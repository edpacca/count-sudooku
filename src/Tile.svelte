<script lang="ts">
    import { hoverStore } from "./lib/hoverStore";

    const { value, c }: { value: number; c: [number, number] } = $props();

    const isHovered = $derived.by(() => {
        const hovered = $hoverStore.hovered;
        return hovered !== null && hovered[0] === c[0] && hovered[1] === c[1];
    });

    const inHoveredLine = $derived.by(() => {
        const hovered = $hoverStore.hovered;
        if (!hovered || isHovered) return false;
        return hovered[0] === c[0] || hovered[1] === c[1];
    });

    function handleEnter() {
        hoverStore.dispatch({ type: "hover", c });
    }

    function handleLeave() {
        hoverStore.dispatch({ type: "unhover" });
    }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
    class="tile center"
    class:hovered={isHovered}
    class:in-hovered-line={inHoveredLine}
    onmouseenter={handleEnter}
    onmouseleave={handleLeave}
>
    {value}
</div>

<style>
    .tile {
        aspect-ratio: 1;
        border: 2px solid green;
        min-width: 1em;
        min-height: 1em;
        background-color: var(--theme);
        font-size: 1.5em;
        font-weight: bold;
    }

    .tile.hovered {
        background-color: var(--highlight);
    }

    .tile.in-hovered-line {
        background-color: color-mix(in srgb, var(--highlight) 35%, var(--bg));

    }
</style>
