import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { CreateDestinationDTO } from 'src/common/DTO`s/transactions/create-destination.dto';
import { CURRENCY_ENUM } from 'src/DB/entities/ledger-transaction.entity';
import { User } from 'src/DB/entities/user.entity';
import {
  PAYMENT_TYPE_ENUM,
  PROVIDER_ENUM,
  WithdrawalDestination,
} from 'src/DB/entities/withdrawal-destination.entity';
import {
  Withdrawal,
  Withdrawal_Status_ENUM,
} from 'src/DB/entities/withdrawal.entity';
import { Repository } from 'typeorm';
import { DataSource } from 'typeorm/browser';

@Injectable()
export class DestinationService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(WithdrawalDestination)
    private readonly destinationRepository: Repository<WithdrawalDestination>,
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async createDestination(user: Partial<User>, data: CreateDestinationDTO) {
    const destination = this.destinationRepository.create({
      provider: PROVIDER_ENUM.PAYMOB,
      type: PAYMENT_TYPE_ENUM.MOBILE_WALLET,
      currency: CURRENCY_ENUM.EGP,
      isActive: false,
      isVerified: false,
      phoneNumber: data.phoneNumber || user.phone,
      user: { id: user.id },
    });
    await this.destinationRepository.save(destination);
    return destination;
  }

  async selectDestination(
    user: Partial<User>,
    destinationId: string,
    withdrawalId: string,
  ) {
    return this.dataSource
      .createEntityManager()
      .transaction(async (manager) => {
        const withdrawalRequest = await manager.findOne(Withdrawal, {
          where: {
            id: withdrawalId as unknown as number,
            user: { id: user.id },
            status: Withdrawal_Status_ENUM.AWAITING_DESTINATION,
          },
          relations: {
            withdrawalDestination: true,
          },
          lock: {
            mode: 'pessimistic_write',
          },
        });

        if (!withdrawalRequest) {
          throw new NotFoundException('No withdrawal requests for you');
        }

        if (
          withdrawalRequest.expiredAt &&
          withdrawalRequest.expiredAt < new Date()
        ) {
          throw new NotFoundException('Withdrawal request has expired');
        }

        const destination = await this.destinationRepository.findOne({
          where: {
            id: destinationId as unknown as number,
            isVerified: true,
            isActive: true,
          },
        });

        if (!destination) {
          throw new NotFoundException('Destination not found or not verified');
        }

        withdrawalRequest.withdrawalDestination = destination;
        withdrawalRequest.status = Withdrawal_Status_ENUM.PENDING;
        await manager.save(withdrawalRequest);

        return {
          msg: 'Successfully selected destination for withdrawal request',
          data: withdrawalRequest,
        };
      });
  }

  async withdrawalDestinations(user: Partial<User>) {
    const destinations = await this.destinationRepository.find({
      where: {
        user,
      },
    });

    return {
      data: destinations,
      msg: 'successfully fetched withdrawal destinations',
    };
  }

  async updateDestination(
    user: Partial<User>,
    destinationId: string,
    data: Partial<WithdrawalDestination>,
  ) {
    const destination = await this.destinationRepository.findOne({
      where: {
        id: destinationId as unknown as number,
        user: { id: user.id },
      },
    });
    if (!destination) {
      throw new NotFoundException('Destination not found');
    }

    await this.destinationRepository.save(destination);
    return destination;
  }
}
