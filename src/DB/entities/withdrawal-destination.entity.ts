import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { CURRENCY_ENUM } from "./ledger-transaction.entity";
import { User } from "./user.entity";
import { Withdrawal } from "./withdrawal.entity";

export enum PROVIDER_ENUM {
    PAYMOB = 'PAYMOB',
}

export enum PAYMENT_TYPE_ENUM {
    BANK_ACCOUNT = 'BANK_ACCOUNT',
    MOBILE_WALLET = 'MOBILE_WALLET'
}

@Entity()
export class WithdrawalDestination {
    @PrimaryGeneratedColumn('uuid')
    id?: number;

    // @Column({ type: 'uuid'})
    // userId?: string ;

    @Column({ type: 'enum', enum: PROVIDER_ENUM, default: PROVIDER_ENUM.PAYMOB})
    provider?: PROVIDER_ENUM;

    @Column({ type: 'enum', enum: PAYMENT_TYPE_ENUM, default: PAYMENT_TYPE_ENUM.MOBILE_WALLET})
    type?: PAYMENT_TYPE_ENUM ;

    @Column({ type: 'varchar'})
    providerRecipientId?: string ;

    @Column({ type: 'varchar'})
    phoneNumber?: string ;

    // @Column({ type: 'varchar'})
    // accountLast4?: string ;

    @Column({ type: 'enum', enum: CURRENCY_ENUM, default: CURRENCY_ENUM.EGP})
    currency?: CURRENCY_ENUM ;

    @Column({ type: 'boolean', default: false})
    isVerified?: boolean ;

    @Column({ type: 'boolean', default: false})
    isActive?: boolean ;

    @CreateDateColumn({ type: 'timestamptz'})
    createdAt?: Date;

    @CreateDateColumn({ type: 'timestamptz'})
    updatedAt?: Date;

    @ManyToOne(() => User, (user) => {user.withdrawalDestinations})
    @JoinColumn({ name: 'userId'})
    user?: User ;

    @OneToMany(() => Withdrawal, (withdrawal) => {withdrawal.withdrawalDestination})
    withdrawals ?: Withdrawal[];


}