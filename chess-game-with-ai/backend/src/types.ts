// class Cell {
//     readonly row: number;
//     readonly col: number;

//     constructor(row: number, col: number) {
//         this.row = row;
//         this.col = col;
//     }
// }

export enum PieceType {
    King = "KING",
    Queen = "QUEEN",
    Rook = "ROOK",
    Knight = "KNIGHT",
    Bishop = "BISHOP",
    Pawn = "PAWN",
}

export enum PlayerColor {
    Black = "BLACK",
    White = "WHITE",
}

export interface Move {
    source: Cell;
    target: Cell;
    sourcePiece: Piece;
    capturedPiece: Piece | null;
}

export interface Piece {
    type: PieceType;
    color: PlayerColor;
    validMovesFn: () => Move[];
}

export interface Cell {
    readonly x: number;
    readonly y: number;
    piece: Piece | null;
}