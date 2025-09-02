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
exports.AuditInterceptor = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
const audit_service_1 = require("../../audit/audit.service");
let AuditInterceptor = class AuditInterceptor {
    constructor(audit) {
        this.audit = audit;
    }
    intercept(context, next) {
        var _a, _b;
        const req = context.switchToHttp().getRequest();
        const user = req.user;
        const method = req.method;
        const path = (_b = (_a = req.route) === null || _a === void 0 ? void 0 : _a.path) !== null && _b !== void 0 ? _b : req.url;
        const body = req.body;
        console.log("user, method,path", user, method), path;
        return next.handle().pipe((0, rxjs_1.tap)((result) => {
            var _a, _b, _c;
            const action = method === 'POST' ? 'CREATE'
                : method === 'PUT' || method === 'PATCH' ? 'UPDATE'
                    : method === 'DELETE' ? 'DELETE'
                        : 'READ';
            if (action !== 'READ') {
                this.audit.log({
                    actionType: action,
                    performedBy: (_b = (_a = user === null || user === void 0 ? void 0 : user.username) !== null && _a !== void 0 ? _a : user === null || user === void 0 ? void 0 : user.sub) !== null && _b !== void 0 ? _b : 'system',
                    affectedEntity: path,
                    previousValue: action === 'CREATE' ? null : (_c = result === null || result === void 0 ? void 0 : result.previous) !== null && _c !== void 0 ? _c : null,
                    newValue: body !== null && body !== void 0 ? body : result,
                });
            }
        }));
    }
};
exports.AuditInterceptor = AuditInterceptor;
exports.AuditInterceptor = AuditInterceptor = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [audit_service_1.AuditService])
], AuditInterceptor);
//# sourceMappingURL=audit.interceptor.js.map