import 'reflect-metadata';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { config } from 'dotenv';
import { NestFactory } from '@nestjs/core';
import express from 'express';
import { configure } from './app';
import { AppModule } from './app.module';

const envPath = ['.env', '../../.env'].find(path => existsSync(path));
if (envPath) config({ path: envPath, quiet: true });

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  configure(app);
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(resolve(__dirname, '../../web/dist')));
  }
  await app.listen(Number(process.env.PORT ?? 3000), '0.0.0.0');
}

void bootstrap();
