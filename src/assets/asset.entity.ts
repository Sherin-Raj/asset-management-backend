import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { AssetCategory } from '../common/enums/asset-category.enum';
import { AssetStatus } from '../common/enums/asset-status.enum';
import { User } from '../users/user.entity';

@Entity('assets')
export class Asset {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() assetName: string;
  @Column({ type: 'enum', enum: AssetCategory }) category: AssetCategory;
  @Column({ nullable: true }) brand: string;
  @Column({ nullable: true }) model: string;
  @Column({ nullable: true, unique: true }) serialNumber: string;
  @Column({ type: 'date', nullable: true }) purchaseDate: string;
  @Column({ type: 'enum', enum: AssetStatus, default: AssetStatus.Available }) status: AssetStatus;
  @Column({ nullable: true }) location: string;
  @ManyToOne(() => User, { nullable: true }) assignedTo: User | null;
  @Column({ type: 'date', nullable: true }) warrantyExpiry: string;
  @Column({ nullable: true }) department: string;
  @Column({ type: 'jsonb', default: {} }) metadata: Record<string, any>;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
