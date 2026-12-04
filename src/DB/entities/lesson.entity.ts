import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Section } from "./section.entity";
import { LessonProgress, ProgressStatus } from "./lessonProgress.entity";
import { Video } from "./video.entity";

@Entity()
@Unique(['sectionId', 'order'])
export class Lesson {
    @PrimaryGeneratedColumn()
    id?: number;

    @Column()
    title?: string;

    @Column()
    sectionId?: number;

    @Column()
    videoId?: number;

    // order of the lesson in the section
    @Column()
    order?: number;
    
    @ManyToOne(() => Section, (section) => section.lessons, { onDelete: "CASCADE" })
    section?: Section;

    @OneToMany(() => LessonProgress, (progress) => progress.lesson)
    progresses?: LessonProgress[];

    @OneToMany(() => Video, (video) => video.lesson)
    video?: Video;
}