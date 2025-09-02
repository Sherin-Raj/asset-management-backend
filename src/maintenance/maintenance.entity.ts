import { Entity, PrimaryGeneratedColumn, ManyToOne, Column, CreateDateColumn } from 'typeorm';
import { Asset } from '../assets/asset.entity';

@Entity('maintenance')
export class Maintenance {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => Asset, { eager: true }) asset: Asset;
  @Column() vendor: string;
  @Column() description: string;
  @Column({ type: 'date' }) date: string;
  @Column('decimal', { precision: 10, scale: 2, default: 0 }) cost: number;
  @Column({ default: 'scheduled' }) status: 'scheduled' | 'completed';
  @CreateDateColumn() createdAt: Date;
}
