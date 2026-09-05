import { writable, type Readable } from "svelte/store";

export type Reducer<State, Action> = (state: State, action: Action) => State;

export type ReducerStore<State, Action> = Readable<State> & {
    dispatch: (action: Action) => void;
};

export function createStore<State, Action>(
    reducer: Reducer<State, Action>,
    initialState: State,
): ReducerStore<State, Action> {
    const { subscribe, update } = writable(initialState);

    function dispatch(action: Action) {
        update((state) => reducer(state, action));
    }

    return { subscribe, dispatch };
}
