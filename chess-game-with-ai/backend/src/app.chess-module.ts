import { Module } from '@nestjs/common';
import { ChessController } from './app.chess-controller';
import { ChessService } from './app.chess-service';

@Module({
    imports: [],
    controllers: [ChessController],
    providers: [ChessService]
})
export class ChessModule {}