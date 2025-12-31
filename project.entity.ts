import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';
import { Video } from '../videos/video.entity';

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, user => user.projects)
  user: User;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column()
  prompt: string;

  @Column({ default: 30 })
  durationSeconds: number;

  @Column({ default: 'cinematic' })
  style: string;

  @Column({ default: 'draft' })
  status: string;

  @OneToMany(() => Video, video => video.project)
  videos: Video[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
