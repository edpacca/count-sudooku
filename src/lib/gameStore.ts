import { createStore, type Reducer } from "./store";
import { PUZZLE, SOLUTION } from "./data";
import type { BoardValues } from "../types";
import { isCorrect } from "./sudoku";

export type GameState = {
    values: BoardValues;
    given: boolean[];
    checked: boolean[];
    eliminated: boolean[][];
    lives: number;
};

export type GameAction =
    | { type: "setValue"; index: number; value: number }
    | { type: "toggleEliminated"; index: number; value: number }
    | { type: "resetEliminated"; index: number }
    | { type: "setChecked"; }
    | { type: "resetChecked"; }


const reducer: Reducer<GameState, GameAction> = (state, action) => {
    switch (action.type) {
        case "setValue": {
            if (state.given[action.index]) return state;
            const values = [...state.values];
            const checked = [...state.checked]
            values[action.index] = action.value;
            checked[action.index] = false;
            return { ...state, checked, values };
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
        case "setChecked": {
          const checked = [...state.checked];
          const values = [...state.values];
          let lives = state.lives;
          var failures = false;
          values.forEach((value, index) => {
            if (value !== 0  && !state.given[index]) {
                checked[index] = true;
                const correct = isCorrect(index, value, SOLUTION);
                if (!correct) failures = true;
            }
          });
          if (failures) {
            console.log(lives);
            lives = lives - 1;
          }
          return { ...state, checked, lives }
        }
        case "resetChecked": {
          const checked = Array(9*9).fill(false);
          return { ...state, checked }
        }
    }
};

const initialState: GameState = {
    values: [...PUZZLE],
    given: PUZZLE.map((v) => v !== 0),
    checked: Array(9*9).fill(false),
    eliminated: PUZZLE.map(() => Array(9).fill(true)),
    lives: 2
};

export const gameStore = createStore(reducer, initialState);
