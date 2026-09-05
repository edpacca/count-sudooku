export type Cell = {
    c: [number, number] // Coordinate
    i: number // Flat index
}

export type BoardValues = number[] // flat, row-major, length 81

export type Board = Cell[]
