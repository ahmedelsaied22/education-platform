import { Body, Controller, Post, Req } from '@nestjs/common';
import { LedgerService } from './ledger.service';
import { LedgerTransaction } from 'src/DB/entities/ledger-transaction.entity';
import { EntityManager } from 'typeorm';
import { type AuthReq } from 'src/common/Gaurds/auth.guard';
import { User } from 'src/DB/entities/user.entity';
import { LedgerEntry } from 'src/DB/entities/ledger-entry.entity';

@Controller('ledger')
export class LedgerController {
    constructor(private readonly ledgerService: LedgerService) {}

    @Post('create-ledger-transaction')
    createLedgerTransaction(
        @Body() data: LedgerTransaction,
        user: Partial<User>,
         manager: EntityManager,
        ) {
        // const user = req.user;
        return this.ledgerService.createLedgerTransaction(data, user, manager);
    }

    @Post('create-ledger-entry')
    createLedgerEntry(
        @Body() data: LedgerEntry,
        user: Partial<User>,
        manager: EntityManager,
    ) {
        return this.ledgerService.createLedgerEntry(data, user, manager);
    }
}
