import { Injectable } from "@nestjs/common";
import { Board } from "./board";

export class ChessService {

    readonly board: Board;

    constructor() {
        this.board = new Board();
    }

    
}