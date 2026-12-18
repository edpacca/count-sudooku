import { createStore, type Reducer } from "./store";
import { PUZZLE, SOLUTION } from "./data";
import type { BoardValues } from "../types";
import { isCorrect } from "./sudoku";

export type GameState = {
    values: BoardValues;
    given: boolean[];
    checked: boolean[];
    candidates: boolean[][];
    lives: number;
};

export type GameAction =
    | { type: "setValue"; index: number; value: number }
    | { type: "toggleCandidate"; index: number; value: number }
    | { type: "resetCandidates"; index: number }
    | { type: "setChecked"; }
    | { type: "resetChecked"; }

function initialCandidates() { 
  return Array(9).fill(false);
}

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
        case "resetCandidates": {
            if (state.given[action.index]) return state;
            const candidates = [...state.candidates];
            const rows = initialCandidates();
            candidates[action.index] = rows;
            return { ...state, candidates };
        }
        case "toggleCandidate": {
            if (state.given[action.index]) return state;
            const candidates = [...state.candidates];
            const row = [...candidates[action.index]];
            row[action.value - 1] = !row[action.value - 1];
            candidates[action.index] = row;
            return { ...state, candidates };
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
    candidates: PUZZLE.map(() => initialCandidates()),
    lives: 2
};

export const gameStore = createStore(reducer, initialState);
