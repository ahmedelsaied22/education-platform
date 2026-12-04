import { Module } from '@nestjs/common';
import { LedgerService } from './ledger.service';
import { LedgerController } from './ledger.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LedgerTransaction } from 'src/DB/entities/ledger-transaction.entity';
import { LedgerEntry } from 'src/DB/entities/ledger-entry.entity';

@Module({
  imports: [TypeOrmModule.forFeature([LedgerTransaction, LedgerEntry])],
  providers: [LedgerService],
  controllers: [LedgerController],
  exports: [LedgerService]
})
export class LedgerModule {}
