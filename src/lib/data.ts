import type { BoardValues } from "../types"
import { getBoards } from "./sudoku"

// One complete, valid, solved sudoku board (row-major).
export const SOLUTION: BoardValues = [
    5, 3, 4, 6, 7, 8, 9, 1, 2,
    6, 7, 2, 1, 9, 5, 3, 4, 8,
    1, 9, 8, 3, 4, 2, 5, 6, 7,
    8, 5, 9, 7, 6, 1, 4, 2, 3,
    4, 2, 6, 8, 5, 3, 7, 9, 1,
    7, 1, 3, 9, 2, 4, 8, 5, 6,
    9, 6, 1, 5, 3, 7, 2, 8, 4,
    2, 8, 7, 4, 1, 9, 6, 3, 5,
    3, 4, 5, 2, 8, 6, 1, 7, 9,
]

// 1 = given clue kept from SOLUTION, 0 = blank for the player to fill in.
const KEEP_MASK = [
    1, 0, 0, 1, 0, 1, 0, 1, 0,
    0, 0, 1, 0, 0, 1, 0, 0, 1,
    0, 1, 0, 0, 1, 0, 1, 0, 0,
    1, 0, 0, 0, 1, 0, 1, 0, 1,
    0, 0, 1, 1, 0, 0, 1, 0, 0,
    0, 1, 0, 0, 0, 1, 0, 1, 0,
    1, 0, 1, 0, 1, 0, 0, 1, 0,
    0, 0, 0, 1, 1, 0, 1, 0, 0,
    0, 1, 0, 0, 0, 1, 0, 0, 1,
]

export const PUZZLE: BoardValues = SOLUTION.map((v, i) => (KEEP_MASK[i] ? v : 0))

export const BOARDS = getBoards()
