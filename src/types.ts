export type Tile = {
    c: [number, number] // Coordinate
    v: number // Value
}

export type BoardValues = number[] // flat, row-major, length 81

export type Board = Tile[]
