import { Module, Logger } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ExampleController } from './example.controller';
import { User } from './entities/user.entity';
import { Task } from './entities/task.entity';
import { AuthModule } from './auth/auth.module';
import { TasksModule } from './tasks/tasks.module';

const logger = new Logger('TypeORM');

function getTypeOrmConfig() {
  // Ensure env loaded (dotenv is also loaded in main.ts, but for safety in tests/other entrypoints)
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  require('dotenv').config();

  const type = process.env.DB_TYPE || 'sqlite';


    if (type === 'mysql') {
    logger.log(`Using MySQL database (DB_TYPE=mysql) with database: ${process.env.DB_NAME || 'uas-fullstack'}. Make sure XAMPP MySQL is running.`);
    return {
      type: 'mysql' as const,
      host: process.env.DB_HOST || '127.0.0.1',
      port: Number(process.env.DB_PORT || 3306),
      username: process.env.DB_USER || 'root',
      password: process.env.DB_PASS || '',
      database: process.env.DB_NAME || 'uas-fullstack',
      entities: [User, Task],
      synchronize: false,

    };
  }

  logger.log('Using SQLite database (default). No XAMPP required.');
  return {
    type: 'sqlite' as const,
    database: process.env.DB_SQLITE_FILE || 'db.sqlite',
    entities: [User, Task],
    synchronize: true,
  };
}

@Module({
  imports: [
    TypeOrmModule.forRoot(getTypeOrmConfig()),
    TypeOrmModule.forFeature([User, Task]),
    AuthModule,
    TasksModule,
  ],
  controllers: [AppController, ExampleController],
  providers: [AppService],
})
export class AppModule {}
