import { Check, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";
import { User } from "./user.entity";
import { LedgerAccount } from "./ledger-account.entity";

export enum WALLET_ENUM {
    STUDENT = 'STUDENT',
    INSTRUCTOR = 'INSTRUCTOR',
    PLATFORM = 'PLATFORM'
}

export enum CURRENCY_ENUM {
    EGP = 'EGP',
    USD = 'USD',
    EUR = 'EUR'
}

@Entity()
@Unique(['user', 'wallet_type', 'currency'])
@Check(`CHK_Wallet_available_non_negative` ,`"available_balance" >= 0`)
@Check(`CHK_Wallet_pending_non_negative` ,`"pending_balance" >= 0`)
@Check(`CHK_Wallet_reserved_non_negative` ,`"reserved_balance" >= 0`)
export class Wallet {
    @PrimaryGeneratedColumn('uuid')
    id?: string;

    @Column({ type: 'enum', enum: WALLET_ENUM, default: WALLET_ENUM.STUDENT })
    wallet_type ?: WALLET_ENUM ;

    @Column({ type: 'enum', enum: CURRENCY_ENUM, default: CURRENCY_ENUM.EGP })
    currency ?: CURRENCY_ENUM ;

    @Column({ type: 'numeric', precision: 19, scale: 4, default: 0 })
    available_balance ?: string ;

    @Column({ type: 'numeric', precision: 19, scale: 4, default: 0 })
    pending_balance ?: string ;

    @Column({ type: 'numeric', precision: 19, scale: 4, default: 0 })
    reserved_balance ?: string ;

    @ManyToOne(() => User, (user) => user.wallets, { onDelete: "RESTRICT" })
    @JoinColumn({ name: 'userId' })
    user ?: User;

    @OneToMany(() => LedgerAccount, (ledgerAccount) => ledgerAccount.wallet)
    ledgerAccounts ?: LedgerAccount[];
}