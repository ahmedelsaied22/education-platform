import { Module } from '@nestjs/common';
import { WalletController } from './wallet.controller';
import { WalletService } from './wallet.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Wallet } from 'src/DB/entities/wallet.entity';
import { User } from 'src/DB/entities/user.entity';
import { JWTService } from 'src/utils/security/token';
import { JwtService } from '@nestjs/jwt';
import { LedgerAccount } from 'src/DB/entities/ledger-account.entity';
import { LedgerTransaction } from 'src/DB/entities/ledger-transaction.entity';
import { LedgerEntry } from 'src/DB/entities/ledger-entry.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Wallet, LedgerAccount, LedgerTransaction, LedgerEntry, User])],
  controllers: [WalletController],
  providers: [WalletService, JWTService, JwtService],
  exports: [WalletService]
})
export class WalletModule {}
