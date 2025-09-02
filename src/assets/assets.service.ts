import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Asset } from './asset.entity';
import { CreateAssetDto } from './dto/create-asset.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';

@Injectable()
export class AssetsService {
  constructor(@InjectRepository(Asset) private repo: Repository<Asset>) {}

  create(dto: CreateAssetDto) {
    const a = this.repo.create(dto as any);
    return this.repo.save(a);
  }
  async update(id: string, dto: UpdateAssetDto) {
    const a = await this.repo.findOne({ where: { id } });
    if (!a) throw new NotFoundException('Asset not found');
    Object.assign(a, dto);
    return this.repo.save(a);
  }
  async remove(id: string) {
    const a = await this.repo.findOne({ where: { id } });
    if (!a) throw new NotFoundException('Asset not found');
    await this.repo.remove(a);
    return { deleted: true };
  }
  findById(id: string) { return this.repo.findOne({ where: { id }, relations: ['assignedTo'] }); }
  findAll(q: { search?: string; category?: any; status?: any }) {
    const where: any = {};
    if (q.category) where.category = q.category;
    if (q.status) where.status = q.status;
    if (q.search) where.assetName = ILike(`%${q.search}%`);
    return this.repo.find({ where, relations: ['assignedTo'], order: { createdAt: 'DESC' } });
  }
}
