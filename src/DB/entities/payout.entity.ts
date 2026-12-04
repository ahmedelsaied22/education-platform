import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Withdrawal } from "./withdrawal.entity";

export enum PAYOUT_STATUS_ENUM {
    PENDING = 'PENDING',
    PROCESSING = 'PROCESSING',
    COMPLETED = 'COMPLETED',
    FAILED = 'FAILED'
}

@Entity()
export class Payout {
    @PrimaryGeneratedColumn('uuid')
    id?: string;

    @Column({ type: 'numeric', precision: 12, scale: 2})
    amount?: string;

    @Column({ type: 'enum', enum: PAYOUT_STATUS_ENUM, default: PAYOUT_STATUS_ENUM.PENDING})
    status?: PAYOUT_STATUS_ENUM;

    @Column({ unique: true })
    idempotencyKey?: string;

    @Column({ nullable: true })
    providerReference?: string;

    @Column({ type: 'timestamp', nullable: true })
    processedAt?: Date ;

    @ManyToOne(() => Withdrawal, (withdrawal) => withdrawal.payouts, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'withdrawalRequestId' })
    withdrawalRequest?: Withdrawal;

}