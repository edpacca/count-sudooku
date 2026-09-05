import type { Board, BoardValues } from "../types"

export function getBoards(): Board[] {

    const boards: Board[] = [];
    for (let b = 0; b < 9; b++) {
        const boxRow = Math.floor(b / 3) * 3
        const boxCol = (b % 3) * 3

        const tiles: Board = []
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                const row = boxRow + i
                const col = boxCol + j
                tiles.push({ c: [row, col], i: row * 9 + col })
            }
        }
        boards.push(tiles)
    }

    return boards
}

export function isCorrect(index: number, value: number, solution: BoardValues): boolean {
    return value !== 0 && value === solution[index]
}
