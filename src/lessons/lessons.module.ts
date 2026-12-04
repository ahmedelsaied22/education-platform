import { Module } from '@nestjs/common';
import { LessonsController } from './lessons.controller';
import { LessonsService } from './lessons.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Lesson } from 'src/DB/entities/lesson.entity';
import { JWTService } from 'src/utils/security/token';
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/DB/entities/user.entity';
import { Section } from 'src/DB/entities/section.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Lesson, User, Section])],
  controllers: [LessonsController],
  providers: [LessonsService, JWTService, JwtService]
})
export class LessonsModule {}
