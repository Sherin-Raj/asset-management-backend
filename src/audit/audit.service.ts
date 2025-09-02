import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from './audit-log.entity';

@Injectable()
export class AuditService {
  constructor(@InjectRepository(AuditLog) private repo: Repository<AuditLog>) {}

  async log(entry: Partial<AuditLog>) {
    const e = this.repo.create(entry as any);
    return this.repo.save(e);
  }

  list() { return this.repo.find({ order: { timestamp: 'DESC' } }); }
}
