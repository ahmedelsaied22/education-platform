import { Module } from '@nestjs/common';
import { DestinationService } from './destination.service';
import { DestinationController } from './destination.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/DB/entities/user.entity';
import { WithdrawalDestination } from 'src/DB/entities/withdrawal-destination.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, WithdrawalDestination])],
  providers: [DestinationService],
  controllers: [DestinationController]
})
export class DestinationModule {}
