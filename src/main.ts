import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Aplica validação em todos os endpoints
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,       // remove campos não definidos nos DTOs
      forbidNonWhitelisted: true, // lança erro se mandar campo inválido
      transform: true,       // transforma os tipos (ex: string -> number)
    }),
  );

  await app.listen(3000);
}
bootstrap();
