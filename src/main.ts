import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // กันปัญหาเรียกจาก frontend คนละ origin
  app.enableCors();

  // ตรวจ body ตาม DTO + ตัด field แปลกปลอม
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // เก็บเฉพาะ field ที่อยู่ใน DTO
      forbidNonWhitelisted: true, // ถ้ามี field แปลกปลอมให้ error
      transform: true, // แปลง type ตาม DTO
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
