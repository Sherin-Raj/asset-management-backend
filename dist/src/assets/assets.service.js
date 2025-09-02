"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const asset_entity_1 = require("./asset.entity");
let AssetsService = class AssetsService {
    constructor(repo) {
        this.repo = repo;
    }
    create(dto) {
        const a = this.repo.create(dto);
        return this.repo.save(a);
    }
    async update(id, dto) {
        const a = await this.repo.findOne({ where: { id } });
        if (!a)
            throw new common_1.NotFoundException('Asset not found');
        Object.assign(a, dto);
        return this.repo.save(a);
    }
    async remove(id) {
        const a = await this.repo.findOne({ where: { id } });
        if (!a)
            throw new common_1.NotFoundException('Asset not found');
        await this.repo.remove(a);
        return { deleted: true };
    }
    findById(id) { return this.repo.findOne({ where: { id }, relations: ['assignedTo'] }); }
    findAll(q) {
        const where = {};
        if (q.category)
            where.category = q.category;
        if (q.status)
            where.status = q.status;
        if (q.search)
            where.assetName = (0, typeorm_2.ILike)(`%${q.search}%`);
        return this.repo.find({ where, relations: ['assignedTo'], order: { createdAt: 'DESC' } });
    }
};
exports.AssetsService = AssetsService;
exports.AssetsService = AssetsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(asset_entity_1.Asset)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AssetsService);
//# sourceMappingURL=assets.service.js.map