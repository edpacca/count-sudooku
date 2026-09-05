import { createStore, type Reducer } from "./store";

export type SelectState = {
    selected: number | null;
};

export type SelectAction =
    | { type: "select"; i: number }
    | { type: "deselect" };

const reducer: Reducer<SelectState, SelectAction> = (state, action) => {
    switch (action.type) {
        case "select":
            return { selected: action.i };
        case "deselect":
            return { selected: null };
    }
};

export const selectStore = createStore(reducer, { selected: null });
