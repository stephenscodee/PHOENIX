import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import { Project } from '../projects/project.entity';
import { Scene } from '../scenes/scene.entity';

@Entity('videos')
export class Video {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Project, project => project.videos)
  project: Project;

  @Column()
  originalPrompt: string;

  @Column({ nullable: true })
  videoUrl: string;

  @Column({ nullable: true })
  thumbnailUrl: string;

  @Column({ nullable: true })
  durationSeconds: number;

  @Column({ nullable: true })
  fileSize: number;

  @Column({ nullable: true })
  resolution: string;

  @Column({ nullable: true })
  format: string;

  @Column({ default: 'pending' })
  renderStatus: string;

  @Column({ default: 0 })
  renderProgress: number;

  @Column({ nullable: true })
  errorMessage: string;

  @Column({ nullable: true })
  renderStartedAt: Date;

  @Column({ nullable: true })
  renderCompletedAt: Date;

  @OneToMany(() => Scene, scene => scene.video)
  scenes: Scene[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
