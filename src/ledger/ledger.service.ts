import { Injectable } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { LEDGER_ENTRY_TYPE_ENUM, LedgerEntry } from 'src/DB/entities/ledger-entry.entity';
import { CURRENCY_ENUM, LEDGER_TRANSACTION_TYPE_ENUM, LedgerTransaction, TRANSACTION_STATUS_ENUM } from 'src/DB/entities/ledger-transaction.entity';
import { User } from 'src/DB/entities/user.entity';
import { Repository } from 'typeorm';
import { DataSource } from 'typeorm/browser';

@Injectable()
export class LedgerService {
    constructor(
        @InjectRepository(LedgerTransaction)
        private readonly ledgerTransRepo: Repository<LedgerTransaction>,
        @InjectRepository(LedgerEntry)
        private readonly ledgerEntry: Repository<LedgerEntry>,
        @InjectDataSource()
        private readonly dataSource: DataSource,
    ) {}

    async createLedgerTransaction(
        data: LedgerTransaction,
        user: Partial<User>,
        manager: DataSource['manager']
    ) {
        const ledgerTransaction = manager.create(LedgerTransaction, {
            status: TRANSACTION_STATUS_ENUM.PENDING,
            type: LEDGER_TRANSACTION_TYPE_ENUM.WIHTDRAWAL,
            amount: data.amount,
            currency: CURRENCY_ENUM.EGP,
            description: data.description,
            entries: [],
        });
        await manager.save(ledgerTransaction);

        return ledgerTransaction;
    }

    async createLedgerEntry(
        data: LedgerEntry,
        user: Partial<User>,
        manager: DataSource['manager'],
    ) {
         const entries = [
            {
                transaction_id: data.transaction?.id as number,
                amount: data.amount,
                account: data.account,
                entry_type: LEDGER_ENTRY_TYPE_ENUM.DEBIT,
            },
            {
                transaction_id: data.transaction?.id as number,
                amount: data.amount,
                account: data.account,
                entry_type: LEDGER_ENTRY_TYPE_ENUM.CREDIT,
            }
        ]

        await manager.save(LedgerEntry, entries);

        return entries;
    }
}
