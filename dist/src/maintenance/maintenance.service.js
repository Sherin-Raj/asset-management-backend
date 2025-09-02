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
exports.MaintenanceService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const maintenance_entity_1 = require("./maintenance.entity");
const audit_service_1 = require("../audit/audit.service");
let MaintenanceService = class MaintenanceService {
    constructor(repo, audit) {
        this.repo = repo;
        this.audit = audit;
    }
    async create(data) {
        const m = this.repo.create(data);
        const saved = await this.repo.save(m);
        await this.audit.log({ actionType: 'MAINTENANCE', affectedEntity: 'maintenance', newValue: saved });
        return saved;
    }
    async update(id, data) {
        const m = await this.repo.findOne({ where: { id } });
        if (!m)
            throw new common_1.NotFoundException('Maintenance not found');
        Object.assign(m, data);
        const saved = await this.repo.save(m);
        await this.audit.log({ actionType: 'MAINTENANCE', affectedEntity: 'maintenance', newValue: saved });
        return saved;
    }
    all() { return this.repo.find({ order: { createdAt: 'DESC' } }); }
    one(id) { return this.repo.findOne({ where: { id } }); }
    async remove(id) { await this.repo.delete(id); return { deleted: true }; }
};
exports.MaintenanceService = MaintenanceService;
exports.MaintenanceService = MaintenanceService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(maintenance_entity_1.Maintenance)),
    __metadata("design:paramtypes", [typeorm_2.Repository, audit_service_1.AuditService])
], MaintenanceService);
//# sourceMappingURL=maintenance.service.js.map