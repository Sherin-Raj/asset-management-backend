import { DataSourceOptions } from 'typeorm';
import { ConfigService } from '@nestjs/config';

export const typeOrmConfig = async (): Promise<DataSourceOptions> => {
  const cs = new ConfigService();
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
  } as DataSourceOptions;
};
