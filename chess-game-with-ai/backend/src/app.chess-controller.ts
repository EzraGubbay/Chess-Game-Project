import { Controller } from '@nestjs/common';
import { ChessService } from './app.chess-service';

@Controller()
export class ChessController {
    constructor(private readonly chessService: ChessService) {}
}