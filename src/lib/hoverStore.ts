import { createStore, type Reducer } from "./store";

export type HoverState = {
    hovered: [number, number] | null;
};

export type HoverAction =
    | { type: "hover"; c: [number, number] }
    | { type: "unhover" };

const reducer: Reducer<HoverState, HoverAction> = (state, action) => {
    switch (action.type) {
        case "hover":
            return { hovered: action.c };
        case "unhover":
            return { hovered: null };
    }
};

export const hoverStore = createStore(reducer, { hovered: null });
