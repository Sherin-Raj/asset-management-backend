import { Entity, PrimaryGeneratedColumn, ManyToOne, Column, CreateDateColumn } from 'typeorm';
import { Asset } from '../assets/asset.entity';
import { User } from '../users/user.entity';

@Entity('assignments')
export class Assignment {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => Asset, { eager: true }) asset: Asset;
  @ManyToOne(() => User, { eager: true, nullable: true }) assignee: User | null;
  @Column({ nullable: true }) department: string;
  @Column({ type: 'timestamp' }) assignedAt: Date;
  @Column({ type: 'timestamp', nullable: true }) returnedAt: Date | null;
  @CreateDateColumn() createdAt: Date;
}
