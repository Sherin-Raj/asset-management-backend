import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Assignment } from './assignment.entity';
import { AssetsService } from '../assets/assets.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class AssignmentsService {
  constructor(
    @InjectRepository(Assignment) private repo: Repository<Assignment>,
    private assets: AssetsService,
    private audit: AuditService,
  ) {}

  async assign(assetId: string, assigneeId?: string, department?: string) {
    const asset = await this.assets.findById(assetId);
    if (!asset) throw new NotFoundException('Asset not found');
    const a = this.repo.create({ asset, assignee: assigneeId ? ({ id: assigneeId } as any) : null, department, assignedAt: new Date() });
    const saved = await this.repo.save(a);
    await this.assets.update(assetId, { status: 'in-use' as any });
    await this.audit.log({ actionType: 'ASSIGN', affectedEntity: 'assignments', newValue: saved });
    return saved;
  }

  async return(assetId: string) {
    const open = await this.repo.findOne({ where: { asset: { id: assetId }, returnedAt: null } });
    if (!open) throw new NotFoundException('No active assignment');
    open.returnedAt = new Date();
    const saved = await this.repo.save(open);
    await this.audit.log({ actionType: 'RETURN', affectedEntity: 'assignments', newValue: saved });
    return saved;
  }

  history(assetId: string) {
    return this.repo.find({ where: { asset: { id: assetId } }, order: { assignedAt: 'DESC' } });
  }
}
