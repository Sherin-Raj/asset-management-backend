import 'dotenv/config';
import { DataSource } from 'typeorm';
import { User } from '../src/users/user.entity';

const ds = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [User],
  synchronize: true,
});

async function run() {
  await ds.initialize();
  const repo = ds.getRepository(User);
  const exists = await repo.findOne({ where: { username: 'admin' } });
  if (!exists) {
    const user = repo.create({ username: 'admin', email: 'admin@example.com', password: 'Admin@123', roles: ['Admin'] });
    await repo.save(user);
    console.log('Admin user created: admin / Admin@123');
  } else {
    console.log('Admin user already exists');
  }
  await ds.destroy();
}
run();
