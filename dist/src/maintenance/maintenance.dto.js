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
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateMaintenanceDto = exports.CreateMaintenanceDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateMaintenanceDto {
}
exports.CreateMaintenanceDto = CreateMaintenanceDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'b1e6c7f0-3a72-4a7b-9b5d-3f1f6d62d8a5', description: 'Asset ID (UUID)' }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateMaintenanceDto.prototype, "assetId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'ABC Vendor Pvt Ltd', description: 'Vendor responsible for maintenance' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMaintenanceDto.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Quarterly air conditioning service', description: 'Maintenance description' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMaintenanceDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-08-28', description: 'Maintenance date (YYYY-MM-DD)' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateMaintenanceDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1200.50, description: 'Maintenance cost' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateMaintenanceDto.prototype, "cost", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'scheduled', enum: ['scheduled', 'completed'], description: 'Status of maintenance' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateMaintenanceDto.prototype, "status", void 0);
class updateMaintenanceDto {
}
exports.updateMaintenanceDto = updateMaintenanceDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'scheduled', enum: ['scheduled', 'completed'], description: 'Status of maintenance' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], updateMaintenanceDto.prototype, "status", void 0);
//# sourceMappingURL=maintenance.dto.js.map