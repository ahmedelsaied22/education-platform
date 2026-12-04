import { Module } from '@nestjs/common';
import { PayoutService } from './payout.service';
import { PayoutController } from './payout.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/DB/entities/user.entity';
import { Payout } from 'src/DB/entities/payout.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Payout])],
  providers: [PayoutService],
  controllers: [PayoutController]
})
export class PayoutModule {}
