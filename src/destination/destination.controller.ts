import { Body, Controller, Get, Param, Patch, Post, Req } from '@nestjs/common';
import { CreateDestinationDTO } from 'src/common/DTO`s/transactions/create-destination.dto';
import { type AuthReq } from 'src/common/Gaurds/auth.guard';
import { DestinationService } from './destination.service';
import { UpdateDestinationDTO } from 'src/common/DTO`s/transactions/update-destination.dto';

@Controller('destination')
export class DestinationController {
    constructor(
        private readonly destinationService: DestinationService,
    ) {}

    @Post('create-destination')
    createDestination (
        @Req() req: AuthReq,
        @Body() data: CreateDestinationDTO,
    ) {
        const user = req.user ;
        return this.destinationService.createDestination(user, data);
    }

    @Patch('/:withdrawalId/select-destination/:destinationId')
    selectDestination (
        @Req() req: AuthReq,
        @Param('destinationId') destinationId: string,
        @Param('withdrawalId') withdrawalId: string,
    ) {
        const user = req.user;
        return this.destinationService.selectDestination(user, destinationId, withdrawalId);
    }

    @Get('withdrawal-destinations')
    withdrawalDestinations(@Req() req: AuthReq) {
        const user = req.user;
        return this.destinationService.withdrawalDestinations(user);
    }

    @Patch('withdrawal-destinations/:destinationId')
    updateDestination(
        @Req() req: AuthReq,
        @Body() data: UpdateDestinationDTO,
        @Param('destinationId') destinationId: string,
    ) {
        const user = req.user;
        return this.destinationService.updateDestination(user, destinationId, data);
    }
}
