import { Module } from '@nestjs/common';
import { TransactionsController } from './transactions.controller';
import { TransactionsService } from './transactions.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/DB/entities/user.entity';
import { Wallet } from 'src/DB/entities/wallet.entity';
import { LedgerModule } from 'src/ledger/ledger.module';
import { WithdrawalDestination } from 'src/DB/entities/withdrawal-destination.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Wallet, WithdrawalDestination]),LedgerModule],
  controllers: [TransactionsController],
  providers: [TransactionsService],
  exports: [],
})
export class TransactionsModule {}
