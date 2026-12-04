import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.entity";
import { WithdrawalDestination } from "./withdrawal-destination.entity";
import { Payout } from "./payout.entity";

export const enum Withdrawal_Status_ENUM {
    PENDING = "PENDING",
    AWAITING_DESTINATION = 'AWAITING_DESTINATION',
    PROCESSING = 'PROCESSING',
    APPROVED = "APPROVED",
    REJECTED = "REJECTED",
    EXPIRED = "EXPIRED",
}

@Entity()
export class Withdrawal {
    @PrimaryGeneratedColumn('uuid')
    id?: number;

    @Column({ type: 'numeric', precision: 19, scale: 4, default: 0 })
    amount?: string;

    @Column({ default: Withdrawal_Status_ENUM.PENDING })
    status?: Withdrawal_Status_ENUM;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt?: Date;

    @Column({ type: 'timestamptz', nullable: true })
    expiredAt?: Date | null ;

    @ManyToOne(() => User, (user) => user.withdrawals, { onDelete: "CASCADE" })
    @JoinColumn({ name: "userId" })
    user?: User;

    @ManyToOne(() => WithdrawalDestination, (withdrawalDestination) => {withdrawalDestination.withdrawals})
    @JoinColumn({ name: 'withdrawalDestinationId'})
    withdrawalDestination ?: WithdrawalDestination;

    @OneToMany(() => Payout, (payout) => payout.withdrawalRequest)
    payouts?: Payout[];
}