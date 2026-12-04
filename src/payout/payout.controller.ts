import { Body, Controller, Param, Post, Req } from '@nestjs/common';
import { PayoutService } from './payout.service';
import { Payout } from 'src/DB/entities/payout.entity';
import { type AuthReq } from 'src/common/Gaurds/auth.guard';

@Controller('payout')
export class PayoutController {
    constructor(
        private readonly payoutService: PayoutService,
    ) {}

    @Post('/:withdrawalRequestId/create-payout/')
    createPayout(
        @Req() req: AuthReq,
        @Param('withdrawalRequestId') withdrawalRequestId: string,
    ) {
        const user = req.user;
        return this.payoutService.createPayout(user, withdrawalRequestId);
    }
}
