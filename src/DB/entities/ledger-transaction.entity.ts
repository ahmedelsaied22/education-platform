import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { LedgerEntry } from "./ledger-entry.entity";

export enum TRANSACTION_STATUS_ENUM {
    PENDING = 'PENDING',
    COMPLETED = 'COMPLETED',
    FAIELD = 'FAIELD',
    REVERSED = 'REVERSED'
}

export enum LEDGER_TRANSACTION_TYPE_ENUM {
    COURSE_PURCHASE = 'COURSE_PURCHASE',
    INSTRUCTOR_PAYOUT = 'INSTRUCTOR_PAYOUT',
    WIHTDRAWAL = 'WITHDRAWAL',
    REFUND = 'REFUND',
    COMMISSION = 'COMMISSION',
    TRANSFER = 'TRANSFER',
}

export enum CURRENCY_ENUM {
    EGP = 'EGP',
    USD = 'USD',
    EUR = 'EUR'
}

@Entity()
export class LedgerTransaction {
    @PrimaryGeneratedColumn('uuid')
    id?: number;

    @Column({ type: 'varchar' , length: 150 , unique: true})
    reference ?: string;

    @Column({ type: 'enum', enum: TRANSACTION_STATUS_ENUM, default: TRANSACTION_STATUS_ENUM.PENDING })
    status ?: TRANSACTION_STATUS_ENUM;

    @Column({ type: 'enum', enum: LEDGER_TRANSACTION_TYPE_ENUM, default: LEDGER_TRANSACTION_TYPE_ENUM.COURSE_PURCHASE })
    type ?: LEDGER_TRANSACTION_TYPE_ENUM;

    @Column({ type: 'decimal', precision: 19, scale: 4, default: 0 })
    amount ?: string;

    @Column({ type: 'enum', enum: CURRENCY_ENUM, default: CURRENCY_ENUM.EGP })
    currency ?: CURRENCY_ENUM;

    @Column({ type: 'text' , nullable: true})
    description ?: string;

    // @Column({ type: 'jsonb'})
    // metadata ?: string;

    @OneToMany(() => LedgerEntry, (ledgerEntry) => ledgerEntry.transaction)
    entries?: LedgerEntry[];
}