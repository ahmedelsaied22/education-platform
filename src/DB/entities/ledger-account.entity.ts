import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Wallet } from "./wallet.entity";
import { LedgerEntry } from "./ledger-entry.entity";

export enum ACCOUNT_TYPE_ENUM {
    ASSET = 'ASSET',
    LIABILITY = 'LIABILITY',
    EQUITY = 'EQUITY',
    REVENUE = 'REVENUE',
    EXPENSE = 'EXPENSE'
}

export enum CURRENCY_ENUM {
    EGP = 'EGP',
    USD = 'USD',
    EUR = 'EUR'
}

@Entity()
export class LedgerAccount {
    @PrimaryGeneratedColumn('uuid')
    id?: number;

    @Column({ type: 'varchar' , length: 150 , unique: true})
    account_code ?: string;

    @Column({ type: 'varchar'})
    account_name ?: string;

    @Column({ type: 'enum', enum: ACCOUNT_TYPE_ENUM, default: ACCOUNT_TYPE_ENUM.ASSET })
    account_type ?: ACCOUNT_TYPE_ENUM ;

    @Column({ type: 'enum', enum: CURRENCY_ENUM, default: CURRENCY_ENUM.EGP })
    currency ?: CURRENCY_ENUM ;

    @Column({ nullable: true })
    wallet_id ?: string;

    @Column({ type: 'boolean', default: true })
    is_active ?: boolean;

    @Column({ type: 'boolean', default: false })
    is_system ?: boolean;

    @ManyToOne(() => Wallet, (wallet) => wallet.ledgerAccounts, { onDelete: "SET NULL" })
    @JoinColumn({ name : 'wallet_id' })
    wallet ?: Wallet;

    @OneToMany(() => LedgerEntry, (ledgerEntry) => ledgerEntry.account)
    entries ?: LedgerEntry[];
}