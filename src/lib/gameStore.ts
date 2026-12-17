import { createStore, type Reducer } from "./store";
import { PUZZLE } from "./data";
import type { BoardValues } from "../types";

export type GameState = {
    values: BoardValues;
    given: boolean[];
    eliminated: boolean[][];
};

export type GameAction =
    | { type: "setValue"; index: number; value: number }
    | { type: "toggleEliminated"; index: number; value: number }
    | { type: "resetEliminated"; index: number };

const reducer: Reducer<GameState, GameAction> = (state, action) => {
    switch (action.type) {
        case "setValue": {
            if (state.given[action.index]) return state;
            const values = [...state.values];
            values[action.index] = action.value;
            return { ...state, values };
        }
        case "resetEliminated": {
            if (state.given[action.index]) return state;
            const eliminated = [...state.eliminated];
            const rows = Array(9).fill(true)
            eliminated[action.index] = rows;
            return { ...state, eliminated };
        }
        case "toggleEliminated": {
            if (state.given[action.index]) return state;
            const eliminated = [...state.eliminated];
            const row = [...eliminated[action.index]];
            row[action.value - 1] = !row[action.value - 1];
            eliminated[action.index] = row;
            return { ...state, eliminated };
        }
    }
};

const initialState: GameState = {
    values: [...PUZZLE],
    given: PUZZLE.map((v) => v !== 0),
    eliminated: PUZZLE.map(() => Array(9).fill(true)),
};

export const gameStore = createStore(reducer, initialState);
