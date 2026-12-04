import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { SelectDestinationDTO } from 'src/common/DTO`s/transactions/select-destination.dto';
import { WithdrawDTO } from 'src/common/DTO`s/wallet/withdraw.dto';
import { LedgerTransaction } from 'src/DB/entities/ledger-transaction.entity';
import { User } from 'src/DB/entities/user.entity';
import { Wallet } from 'src/DB/entities/wallet.entity';
import { WithdrawalDestination } from 'src/DB/entities/withdrawal-destination.entity';
import { Withdrawal, Withdrawal_Status_ENUM } from 'src/DB/entities/withdrawal.entity';
import { LedgerService } from 'src/ledger/ledger.service';
import { DataSource } from 'typeorm';
import { Repository } from 'typeorm/browser/repository/Repository.js';

@Injectable()
export class TransactionsService {
    constructor(
        @InjectRepository(Wallet)
        private readonly walletRepository: Repository<Wallet>,
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        @InjectRepository(WithdrawalDestination)
        private readonly destinationRepository: Repository<WithdrawalDestination>,
        @InjectDataSource()
        private readonly dataSource: DataSource,
        private readonly ledgerService: LedgerService,
    ) {}

    async withDrawalRequest(
        user: Partial<User>,
        data: WithdrawDTO,
     ) {
        try {
        if (Number(data.amount) <= 0) {
            throw new BadRequestException('Invalid withdrawal amount');
        }

        // start database transaction
        return this.dataSource.transaction(async (manager) => {
            let wallet = await manager.findOne(Wallet, {
                where: {
                    id: data.walletId
                },
                lock: {
                    mode: 'pessimistic_write'
                },
                relations: { ledgerAccounts: true },
            });

            if (!wallet) {
                throw new NotFoundException('Wallet not found');
        }

            if (Number(wallet.available_balance) < Number(data.amount)) {
            throw new BadRequestException('Insufficient balance');
        }

        // create a new transaction record for the withdrawal request
        const withdrawalRequest = manager.create(Withdrawal,{
            amount: data.amount?.toString(),
            wallet: { id: data.walletId },
            user: { id: user.id },
            status: Withdrawal_Status_ENUM.AWAITING_DESTINATION,
            expiredAt: Date.now() + 24 * 60 * 60 * 1000 ,
        });
        await manager.save(withdrawalRequest);

        // update the wallet's available balance
        wallet.available_balance = (Number(wallet.available_balance) - Number(data.amount)).toString();
        wallet.reserved_balance = (Number(wallet.reserved_balance) + Number(data.amount)).toString();
        await manager.save(wallet);

        // // time to record the transaction into ledger
        // const ledgerTransaction = await this.ledgerService.createLedgerTransaction({
        //     amount: data.amount?.toString(),
        //     description: `Withdrawal ${withdrawalRequest.id?.toString() ?? ''}`,
        // },
        // user,
        // manager)

        // // creating ledger entries
        // const entries = await this.ledgerService.createLedgerEntry({
        //     transaction: ledgerTransaction ,
        //     amount: ledgerTransaction.amount,
        //     account: wallet.ledgerAccounts?.[0],
        // },
        // user,
        // manager)

        // await manager.update(LedgerTransaction, { id: ledgerTransaction.id }, { entries });
        // await manager.save(ledgerTransaction);

        // then make a commit

        return {
            msg: 'successfully process',
            data: {
                withdrawalRequest,
                // ledgerTransaction,
                // entries,
            }
        }
        })
        } catch (err) {
            throw new BadRequestException('Error occures during withdrawal request process => ' + err );
        }
    }

    // async selectWithdrawalDestination(user: Partial<User>, data: SelectDestinationDTO) {
    //     const userInfo = await this.userRepository.findOne({
    //         where: {
    //             id: user.id,
    //         },
    //         relations: {
    //             withdrawals: true,
    //         }
    //     })
    //     if (!userInfo) {
    //         throw new BadRequestException('user not found');
    //     }

    //     const destination = await this.destinationRepository.findOne({
    //         where: {
    //             id: Number(data.destinationId),
    //             isActive: true ,
    //             isVerified: true,
    //             }
    //     })
    //     if (!destination) {
    //         throw new BadRequestException('try to create destination');
    //     }
    //     return this.dataSource.transaction(async (manager) => {

    //         const withdrawal = await manager.getRepository(Withdrawal)
    //         .createQueryBuilder('withdrawal')
    //         .setLock('pessimistic_write')
    //         .where('withdrawal = :id', { id: userInfo.withdrawals })
    //         .getOne();

    //         if (!withdrawal ) {
    //             throw new BadRequestException('No withdrawal found')
    //         }

    //         if (new Date(withdrawal.expiredAt as Date).getTime() < Date.now()) {
    //             throw new BadRequestException('this withdrawal expired');
    //         }

    //         if (withdrawal.status != Withdrawal_Status_ENUM.AWAITING_DESTINATION) {
    //             throw new BadRequestException('this withdrawal is already updated')
    //         }

    //         withdrawal.withdrawalDestination = destination ;
    //         withdrawal.status = Withdrawal_Status_ENUM.PENDING ;

    //         return {
    //             msg: 'withdrawal is now pending',
    //         }

    //     })
    // }
}
