import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { LessonsService } from './lessons.service';
import { Roles, RolesGuard } from 'src/common/Gaurds/role.guard';
import { AuthGaurd } from 'src/common/Gaurds/auth.guard';
import { UserRole } from 'src/DB/entities/user.entity';
import { CreateLessonDTO } from 'src/common/DTO`s/lessons/createLesson.dto';
import { UpdateLessonDTO } from 'src/common/DTO`s/lessons/updateLesson.dto';

@Controller('courses/:courseId/sections/:sectionId/lessons')
export class LessonsController {
    constructor(
        private readonly lessonService: LessonsService,
    ) {}

    @Post('create-lesson')
    @UseGuards(AuthGaurd, RolesGuard)
    @Roles(UserRole.ADMIN, UserRole.INSTRUCTOR)
    async createLesson(
        @Body() body: CreateLessonDTO,
        @Req() req: any,
        @Param('courseId') courseId: number,
        @Param('sectionId') sectionId: number
    ) {
        const user = req.user;
        return this.lessonService.createLesson(body, user, courseId, sectionId);
    }

    @Patch('update-lesson/:lessonId')
    @UseGuards(AuthGaurd, RolesGuard)
    @Roles(UserRole.ADMIN, UserRole.INSTRUCTOR)
    async updateLesson(
        @Param('lessonId') lessonId: number,
        @Param('sectionId') sectionId: number,
        @Req() req: any,
        @Body() body: UpdateLessonDTO,
    ) {
        const user = req.user;
        return await this.lessonService.updateLesson(lessonId, sectionId, user, body);
    }

    @Delete('delete-lesson/:lessonId')
    @UseGuards(AuthGaurd, RolesGuard)
    @Roles(UserRole.ADMIN, UserRole.INSTRUCTOR)
    async deleteLesson(
        @Param('lessonId') lessonId: number,
        @Param('sectionId') sectionId: number,
        @Req() req: any,
    ) {
        const user = req.user;
        return await this.lessonService.deleteLesson(lessonId, sectionId, user);
    }

    @Get('get-lesson/:lessonId')
    // @UseGuards(AuthGaurd, RolesGuard)
    // @Roles(UserRole.ADMIN, UserRole.INSTRUCTOR, UserRole.STUDENT)
    async getLesson(
        @Param('lessonId') lessonId: number,
        @Param('sectionId') sectionId: number,
        @Req() req: any,
    ) {
        const user = req.user;
        return await this.lessonService.getLesson(lessonId, sectionId);
    }

    @Get('get-lesson')
    async getAllLessons(
        @Param('courseId') courseId: number,
        @Param('sectionId') sectionId: number,
    ) {
        return await this.lessonService.getAllLessons(courseId, sectionId)
    }
}
