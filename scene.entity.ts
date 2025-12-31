import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { Video } from '../videos/video.entity';

@Entity('scenes')
export class Scene {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Video, video => video.scenes)
  video: Video;

  @Column()
  sceneNumber: number;

  @Column()
  description: string;

  @Column({ nullable: true })
  durationSeconds: number;

  @Column({ nullable: true })
  imagePrompt: string;

  @Column({ nullable: true })
  generatedImageUrl: string;

  @Column({ nullable: true })
  transitionType: string;

  @CreateDateColumn()
  createdAt: Date;
}
