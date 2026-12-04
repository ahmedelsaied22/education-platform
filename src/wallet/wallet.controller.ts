import { Body, Controller, Post, Req } from '@nestjs/common';
import { WalletService } from './wallet.service';
import { WithdrawDTO } from 'src/common/DTO`s/wallet/withdraw.dto';
import { type AuthReq } from 'src/common/Gaurds/auth.guard';
import { EntityManager } from 'typeorm';

@Controller('wallet')
export class WalletController {
    constructor (private readonly walletService: WalletService) {}

    @Post('create-wallet')
    createWallet(@Req() req: AuthReq, manager: EntityManager) {
        const user = req.user ;
        return this.walletService.createWallet(user, manager);
    }

    // @Post('withdraw')
    // Withdraw(@Body() dto: WithdrawDTO) {
    //     return this.walletService.withdraw(dto);
    // }
}
