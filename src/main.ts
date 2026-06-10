import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';

dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Allow frontend dev server by default (Vite -> 5173). You can override
  // by setting FRONTEND_URL env (comma-separated allowed origins).
  // CORS: to fix preflight failures, allow the actual frontend origin(s).
  // Recommended for dev: set FRONTEND_URL to your Vite origin (e.g. http://localhost:5173).
  const frontend = process.env.FRONTEND_URL;
  const allowedOrigins = (frontend ?? 'http://localhost:5173').split(',').map(s => s.trim());

  app.enableCors({ origin: allowedOrigins, credentials: true });


  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();


