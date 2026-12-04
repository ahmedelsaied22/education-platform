import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { randomUUID, UUID } from 'crypto';
import { Payout, PAYOUT_STATUS_ENUM } from 'src/DB/entities/payout.entity';
import { User } from 'src/DB/entities/user.entity';
import { Withdrawal, Withdrawal_Status_ENUM } from 'src/DB/entities/withdrawal.entity';
import { DataSource } from 'typeorm/browser/data-source/DataSource.js';
import { Repository } from 'typeorm/browser/repository/Repository.js';

@Injectable()
export class PayoutService {
  constructor(
    @InjectRepository(Payout)
    private readonly payoutRepository: Repository<Payout>,
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async createPayout(user: Partial<User>, withdrawalRequestId: string) {
    return this.dataSource.transaction(async (manager) => {
        const withdrawalRequest = await manager.findOne(Withdrawal, {
            where: {
                id: withdrawalRequestId as unknown as number,
                status: Withdrawal_Status_ENUM.PENDING,
            },
            lock: {
                'mode': 'pessimistic_write',
            }
        });
        if (!withdrawalRequest) {
            throw new NotFoundException('this withdrawal Request not found');
        }
        if ((withdrawalRequest.expiredAt as Date) < new Date(Date.now()) ) {
            throw new NotFoundException('this withdrawal Request has expired');
        }
        if (!withdrawalRequest.withdrawalDestination) {
            throw new BadRequestException('select destination first for this withdrawal request')
        }

        const payoutAttempt = withdrawalRequest.payouts?.findIndex(payout => payout.status === 'PENDING' || payout.status === 'PROCESSING');
        if (payoutAttempt && payoutAttempt > -1) {
            throw new BadRequestException('there is already a payout attempt for this withdrawal request');
        }
         
        const idempotencyKey = randomUUID();

        const payout = manager.create(Payout, {
            amount: withdrawalRequest.amount,
            status: PAYOUT_STATUS_ENUM.PENDING,
            idempotencyKey: idempotencyKey,
            withdrawalRequest: { id: withdrawalRequestId as unknown as number },
            withdrawalRequestId: withdrawalRequestId,
        });

        await manager.save(payout);

        withdrawalRequest.status = Withdrawal_Status_ENUM.PROCESSING;
        await manager.save(withdrawalRequest);


        return payout;
    });
  }
}
