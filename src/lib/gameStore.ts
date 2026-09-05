import { createStore, type Reducer } from "./store";
import { PUZZLE } from "./data";
import type { BoardValues } from "../types";

export type GameState = {
    values: BoardValues;
    given: boolean[];
};

export type GameAction = { type: "setValue"; index: number; value: number };

const reducer: Reducer<GameState, GameAction> = (state, action) => {
    switch (action.type) {
        case "setValue": {
            if (state.given[action.index]) return state;
            const values = [...state.values];
            values[action.index] = action.value;
            return { ...state, values };
        }
    }
};

const initialState: GameState = {
    values: [...PUZZLE],
    given: PUZZLE.map((v) => v !== 0),
};

export const gameStore = createStore(reducer, initialState);
