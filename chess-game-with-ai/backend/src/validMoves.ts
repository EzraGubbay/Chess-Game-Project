import { Move, PieceType } from "./types"

export const validMovesKing = (): Move[] => {
    let moves: Move[] = [];

    return moves;
}
export const validMovesQueen = (): Move[] => {
    let moves: Move[] = [];

    return moves;
}
export const validMovesRook = (): Move[] => {
    let moves: Move[] = [];

    return moves;
}
export const validMovesKnight = (): Move[] => {
    let moves: Move[] = [];

    return moves;
}
export const validMovesBishop = (): Move[] => {
    let moves: Move[] = [];

    return moves;
}
export const validMovesPawn = (): Move[] => {
    let moves: Move[] = [];

    return moves;
}

export const validMovesFns: Record<PieceType, () => Move[]> = {
    [PieceType.King]: validMovesKing,
    [PieceType.Queen]: validMovesQueen,
    [PieceType.Rook]: validMovesRook,
    [PieceType.Knight]: validMovesKnight,
    [PieceType.Bishop]: validMovesBishop,
    [PieceType.Pawn]: validMovesPawn,
}