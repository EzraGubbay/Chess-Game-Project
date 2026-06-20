import { PieceType, PlayerColor, Cell, } from "./types";
import { validMovesFns } from "./validMoves";

const ROWS = 8;
const COLS = 8;
export class Board {
    readonly board: Cell[][] = Array.from({ length: ROWS }, (_, rowIndex) => 
        Array.from({ length: COLS }, (_, colIndex) => ({
                x: rowIndex,
                y: colIndex,
                piece: null,
        }))
    );

    constructor() {
        this.initializeChessBoard();
    }

    initializeChessBoard (): void {
        const BACK_ROW_SETUP: PieceType[] = [
            PieceType.Rook, PieceType.Knight, PieceType.Bishop, PieceType.King,
            PieceType.Queen, PieceType.Bishop, PieceType.Knight, PieceType.Rook,
        ];

        for (let row = 0; row < this.board.length; row++) {
            for (let col = 0; col < this.board[row].length; col++) {
                const color = row < 2 ? PlayerColor.Black : PlayerColor.White;

                if (row === 0 || row === 7) {
                    this.board[row][col].piece = { type: BACK_ROW_SETUP[col], color, validMovesFn: validMovesFns[BACK_ROW_SETUP[col]] };
                } else if (row === 1 || row === 6) {
                    this.board[row][col].piece = { type: PieceType.Pawn, color, validMovesFn: validMovesFns[PieceType.Pawn] };
                } else {
                    this.board[row][col].piece = null;
                }
            }
        }
    }
}