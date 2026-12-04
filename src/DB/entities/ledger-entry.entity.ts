import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";
import { LedgerTransaction } from "./ledger-transaction.entity";
import { LedgerAccount } from "./ledger-account.entity";

export enum LEDGER_ENTRY_TYPE_ENUM {
    DEBIT = 'DEBIT',
    CREDIT = 'CREDIT'
}

@Entity()
export class LedgerEntry {
    @PrimaryGeneratedColumn('uuid')
    id?: number;

    @ManyToOne(() => LedgerTransaction, (ledgerTransaction) => ledgerTransaction.entries, { nullable: false})
    @JoinColumn({name: 'transaction_id'})
    transaction ?: LedgerTransaction;

    @Column({ type: 'decimal', precision: 19, scale: 4, default: 0 })
    amount ?: string;

    @ManyToOne(() => LedgerAccount, (ledgerAccount) => ledgerAccount.entries, { nullable: false })
    @JoinColumn({ name : 'account_id'})
    account ?: LedgerAccount;

    @Column({ type: 'enum', enum: LEDGER_ENTRY_TYPE_ENUM, default: LEDGER_ENTRY_TYPE_ENUM.DEBIT })
    entry_type ?: LEDGER_ENTRY_TYPE_ENUM;

}