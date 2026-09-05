<script lang=ts>
    export let value: number;
</script>

<div class="tile center">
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

    .tile:hover {
        background-color: var(--highlight);
    }
</style>
