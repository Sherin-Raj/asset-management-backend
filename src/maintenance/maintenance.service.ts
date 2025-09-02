import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Maintenance } from './maintenance.entity';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class MaintenanceService {
  constructor(@InjectRepository(Maintenance) private repo: Repository<Maintenance>, private audit: AuditService) {}

  async create(data: Partial<Maintenance>) {
    const m = this.repo.create(data as any);
    const saved = await this.repo.save(m);
    await this.audit.log({ actionType: 'MAINTENANCE', affectedEntity: 'maintenance', newValue: saved });
    return saved;
  }
  async update(id: string, data: Partial<Maintenance>) {
    const m = await this.repo.findOne({ where: { id } });
    if (!m) throw new NotFoundException('Maintenance not found');
    Object.assign(m, data);
    const saved = await this.repo.save(m);
    await this.audit.log({ actionType: 'MAINTENANCE', affectedEntity: 'maintenance', newValue: saved });
    return saved;
  } 
  all() { return this.repo.find({ order: { createdAt: 'DESC' } }); }
  one(id: string) { return this.repo.findOne({ where: { id } }); }
  async remove(id: string) { await this.repo.delete(id); return { deleted: true }; }
}
