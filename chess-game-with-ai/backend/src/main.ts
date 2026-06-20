import { NestFactory } from '@nestjs/core';
import { ChessModule } from './app.chess-module';

async function bootstrap() {
  const app = await NestFactory.create(ChessModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
