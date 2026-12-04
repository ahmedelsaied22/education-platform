import { Body, Controller, Patch, Post, Req } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { type AuthReq } from 'src/common/Gaurds/auth.guard';
import { WithdrawDTO } from 'src/common/DTO`s/wallet/withdraw.dto';
import { SelectDestinationDTO } from 'src/common/DTO`s/transactions/select-destination.dto';
import { CreateDestinationDTO } from 'src/common/DTO`s/transactions/create-destination.dto';

@Controller('transactions')
export class TransactionsController {
    constructor(
        private readonly transactionService: TransactionsService,
    ) {}

    @Post('/withdrawal-request')
    withDrawalRequest(
        @Req() req: AuthReq,
        @Body() data: WithdrawDTO
) {
        const user = req.user;
        console.log(user);
        return this.transactionService.withDrawalRequest(user, data);
    }

    // @Patch(':withdrawalId/select-withdrawal-destination')
    // selectWithdrawalDestination(
    //     @Req() req: AuthReq,
    //     @Body() data: SelectDestinationDTO,
    // ) {
    //     const user = req.user;
    //     return this.transactionService.selectWithdrawalDestination(user, data);
    // }
}
