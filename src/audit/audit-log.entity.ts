import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() actionType: string;
  @Column({ nullable: true }) performedBy: string;
  @CreateDateColumn() timestamp: Date;
  @Column() affectedEntity: string;
  @Column({ type: 'jsonb', nullable: true }) previousValue: any;
  @Column({ type: 'jsonb', nullable: true }) newValue: any;
}
