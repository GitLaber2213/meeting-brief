import type { INestApplication } from '@nestjs/common';

export function configure(app: INestApplication) {
  app.setGlobalPrefix('api');
}
