import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { ACCOUNT_TYPE_ENUM, LedgerAccount } from 'src/DB/entities/ledger-account.entity';
import { LedgerEntry } from 'src/DB/entities/ledger-entry.entity';
import { LedgerTransaction } from 'src/DB/entities/ledger-transaction.entity';
import { User, UserRole } from 'src/DB/entities/user.entity';
import { CURRENCY_ENUM, Wallet, WALLET_ENUM } from 'src/DB/entities/wallet.entity';
import { Repository } from 'typeorm';
import { DataSource } from 'typeorm';

@Injectable()
export class WalletService {
    constructor(
        @InjectRepository(Wallet)
        private readonly walletRepo: Repository<Wallet>,
        @InjectRepository(LedgerAccount) 
        private readonly accountRepo: Repository<LedgerAccount>,
        @InjectRepository(LedgerTransaction)
        private readonly ledgerTransRepo: Repository<LedgerTransaction>,
        @InjectRepository(LedgerEntry) 
        private readonly ledgerEntryRepo: Repository<LedgerEntry>,
        @InjectRepository(User)
        private readonly userRepo: Repository<User>,
        @InjectDataSource()
        private readonly dataSource: DataSource,
    ) {}


    async createWallet(user: Partial<User>, manager: DataSource['manager']) {
        console.log('create wallet service');
        try {
        const wallet = await this.walletRepo.findOne({ where: { user: { id: user.id } } });
        if (wallet) {
            return wallet;
        }
        const userRole = user.role;
        let walletType = WALLET_ENUM.PLATFORM;

        if (userRole == UserRole.ADMIN) {
            walletType = WALLET_ENUM.PLATFORM;
        } else if (userRole == UserRole.INSTRUCTOR) {
            walletType = WALLET_ENUM.INSTRUCTOR;
        } else {
            walletType = WALLET_ENUM.STUDENT;
        }
        console.log('before newWallet ');
        const newWallet =  this.walletRepo.create({
            user: { id: user.id },
            wallet_type: walletType,
            currency: CURRENCY_ENUM.EGP,
            available_balance: '0',
            pending_balance: '0',
            reserved_balance: '0'
        });
        if (manager) {
            await manager.save(newWallet);
        } else {
            throw new BadRequestException('can not create wallet')
        }

        // testing bad senario and everything works good
        // throw new Error('Testing transaction rollback');
        
        const ledgerAccount = this.accountRepo.create({
            account_code: `WALLET-${newWallet.id}`,
            account_name: `Wallet Account for ${user.email}`,
            account_type: ACCOUNT_TYPE_ENUM.ASSET,
            currency: CURRENCY_ENUM.EGP,
            wallet: newWallet,
        });
        if (manager) {
            await manager.save(ledgerAccount);
        } else {
            throw new BadRequestException('can not create ledger account')
        }

        return {
            msg: "Wallet created successfully",
            data: {
                newWallet,
                ledgerAccount
            },
        };
        } catch (error) {
            throw new BadRequestException('Error creating wallet: ' + error);
        }
    }

    // async withdraw(dto) {
    //     const { walletId, amount } = dto;
    // }
}
