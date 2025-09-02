"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typeOrmConfig = void 0;
const config_1 = require("@nestjs/config");
const typeOrmConfig = async () => {
    const cs = new config_1.ConfigService();
    return {
        type: 'postgres',
        host: cs.get('DB_HOST'),
        port: Number(cs.get('DB_PORT')),
        username: cs.get('DB_USER'),
        password: cs.get('DB_PASS'),
        database: cs.get('DB_NAME'),
        autoLoadEntities: true,
        synchronize: true,
        logging: cs.get('DB_LOGGING') === 'true',
    };
};
exports.typeOrmConfig = typeOrmConfig;
//# sourceMappingURL=typeorm.config.js.map