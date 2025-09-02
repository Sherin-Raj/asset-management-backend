"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../src/users/user.entity");
const ds = new typeorm_1.DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    entities: [user_entity_1.User],
    synchronize: true,
});
async function run() {
    await ds.initialize();
    const repo = ds.getRepository(user_entity_1.User);
    const exists = await repo.findOne({ where: { username: 'admin' } });
    if (!exists) {
        const user = repo.create({ username: 'admin', email: 'admin@example.com', password: 'Admin@123', roles: ['Admin'] });
        await repo.save(user);
        console.log('Admin user created: admin / Admin@123');
    }
    else {
        console.log('Admin user already exists');
    }
    await ds.destroy();
}
run();
//# sourceMappingURL=seed-admin.js.map