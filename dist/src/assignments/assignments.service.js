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
exports.AssignmentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const assignment_entity_1 = require("./assignment.entity");
const assets_service_1 = require("../assets/assets.service");
const audit_service_1 = require("../audit/audit.service");
let AssignmentsService = class AssignmentsService {
    constructor(repo, assets, audit) {
        this.repo = repo;
        this.assets = assets;
        this.audit = audit;
    }
    async assign(assetId, assigneeId, department) {
        const asset = await this.assets.findById(assetId);
        if (!asset)
            throw new common_1.NotFoundException('Asset not found');
        const a = this.repo.create({ asset, assignee: assigneeId ? { id: assigneeId } : null, department, assignedAt: new Date() });
        const saved = await this.repo.save(a);
        await this.assets.update(assetId, { status: 'in-use' });
        await this.audit.log({ actionType: 'ASSIGN', affectedEntity: 'assignments', newValue: saved });
        return saved;
    }
    async return(assetId) {
        const open = await this.repo.findOne({ where: { asset: { id: assetId }, returnedAt: null } });
        if (!open)
            throw new common_1.NotFoundException('No active assignment');
        open.returnedAt = new Date();
        const saved = await this.repo.save(open);
        await this.audit.log({ actionType: 'RETURN', affectedEntity: 'assignments', newValue: saved });
        return saved;
    }
    history(assetId) {
        return this.repo.find({ where: { asset: { id: assetId } }, order: { assignedAt: 'DESC' } });
    }
};
exports.AssignmentsService = AssignmentsService;
exports.AssignmentsService = AssignmentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(assignment_entity_1.Assignment)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        assets_service_1.AssetsService,
        audit_service_1.AuditService])
], AssignmentsService);
//# sourceMappingURL=assignments.service.js.map