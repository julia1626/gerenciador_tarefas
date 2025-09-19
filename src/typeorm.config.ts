import { DataSource } from 'typeorm';
import { TaskEntity } from './tasks/entities/task.entity';
import { UserEntity } from './users/entities/user.entity';

export default new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: +(process.env.DB_PORT || 3306),
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '1234',
  database: process.env.DB_NAME || 'tasks',
  entities: [UserEntity, TaskEntity],
  migrations: ['dist/migrations/*.js', 'src/migrations/*.ts'],
  synchronize: true,
  timezone: 'Z',
  logging: false,
});
