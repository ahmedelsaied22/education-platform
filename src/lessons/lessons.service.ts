import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateLessonDTO } from 'src/common/DTO`s/lessons/createLesson.dto';
import { UpdateLessonDTO } from 'src/common/DTO`s/lessons/updateLesson.dto';
import { Lesson } from 'src/DB/entities/lesson.entity';
import { Section } from 'src/DB/entities/section.entity';
import { User } from 'src/DB/entities/user.entity';
import { In, Repository } from 'typeorm';

@Injectable()
export class LessonsService {
  constructor(
    @InjectRepository(Lesson)
    private readonly lessonRepository: Repository<Lesson>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Section)
    private readonly sectionRepository: Repository<Section>,
  ) {}

  async createLesson(
    body: CreateLessonDTO,
    user: Partial<User>,
    courseId: number,
    sectionId: number,
  ) {
    if (!courseId || !sectionId) {
      throw new Error(
        'Course ID and Section ID are required to create a lesson',
      );
    }
    const section = await this.sectionRepository.findOne({
        where: {
            id: sectionId,
            course: {id: courseId}
        }
    })
    if (!section) {
        throw new NotFoundException('section not found')
    }

    const lessonExist = await this.lessonRepository.findOne({
      where: {
        title: body.title,
        section: {
          id: sectionId,
          courseId: courseId,
        }
      }
    })
    if (lessonExist) {
      throw new BadRequestException('this lesson already exist in this section')
    }

    const instructor = await this.userRepository
      .createQueryBuilder('user')
      .innerJoin('user.instructorCourses', 'course')
      .innerJoin('course.instructor', 'instructor')
      .where('instructor.id = :instructorId', { instructorId: user.id })
      .getOne();
    // console.log(instructor);

    if (!instructor) {
      throw new Error('Only the instructor of a course can create lessons');
    }
    try {
      const lesson = this.lessonRepository.create({
        title: body.title,
        sectionId,
        order: body.order,
        videoId: 0,
      });
      await this.lessonRepository.save(lesson);

      return {
        msg: 'lesson created successfully',
        data: lesson,
        status: 201,
      };
    } catch (error) {
      throw new BadRequestException('Error creating lesson: ' + error);
    }
  }

  async updateLesson(
    lessonId: number,
    sectionId: number,
    user: Partial<User>,
    body: UpdateLessonDTO,
  ) {
    const lesson = await this.lessonRepository.findOne({
      where: {
        id: lessonId,
        sectionId: sectionId,
        // courseId: courseId,
      },
    });
    if (!lesson) {
      throw new NotFoundException('Lesson not found');
    }

    const instructor = await this.userRepository
      .createQueryBuilder('user')
      .innerJoin('user.instructorCourses', 'course')
      .innerJoin('course.instructor', 'instructor')
      .where('instructor.id = :instructorId', { instructorId: user.id })
      .getOne();

    if (!instructor) {
      throw new ForbiddenException('you don`t have access to edit this course');
    }
    try {
      await this.lessonRepository.update(lessonId, {
        title: body.title || lesson.title,
        sectionId: lesson.sectionId,
        order: body.order || lesson.order,
        videoId: lesson.videoId || '',
      });
    } catch (error) {
      console.error('Error updating lesson:', error);
      throw new BadRequestException('Error updating lesson: ' + error);
    }
    return {
      msg: 'lesson updated successfully',
      status: 202,
    };
  }

  async deleteLesson(
    lessonId: number,
    sectionId: number,
    user: Partial<User>,
  ) {
    const lesson = await this.lessonRepository.findOne({
      where: {
        id: lessonId,
        sectionId: sectionId,
      },
    });
    if (!lesson) {
      throw new NotFoundException('Lesson not found');
    }
    const instructor = await this.userRepository
      .createQueryBuilder('user')
      .innerJoin('user.instructorCourses', 'course')
      .innerJoin('course.instructor', 'instructor')
      .where('instructor.id = :instructorId', { instructorId: user.id })
      .getOne();

    if (!instructor) {
      throw new ForbiddenException('you don`t have access to delete this course');
    }
    await this.lessonRepository.delete(lessonId);
    return {
      msg: 'lesson deleted successfully',
      status: 200,
    };
}

async getLesson(lessonId: number, sectionId: number) {
    const lesson = await this.lessonRepository.findOne({
      where: {
        id: lessonId,
        sectionId: sectionId,
      },
    });
    if (!lesson) {
      throw new NotFoundException('Lesson not found');
    }
    return {
        msg: 'lesson fetched successfully',
        data: lesson,
        status: 200,
    }
}

async getAllLessons(courseId: number, sectionId: number) {
    if (!courseId || !sectionId) {
        throw new BadRequestException('coures ID and section ID are required');
    }

const data = this.lessonRepository
  .createQueryBuilder('lesson')
  .innerJoinAndSelect('lesson.section', 'section')
  .where('section.id = :sectionId', { sectionId })
  .innerJoin('section.course', 'course')
  .andWhere('course.id = :courseId', { courseId })
  .orderBy('lesson.order', 'ASC')

  const lessons = await data.getMany(); 
    return {
        data: lessons,
    }
}

}
