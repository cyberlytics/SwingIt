<script>
    import PlayerCard from "./PlayerCard.svelte";

    let { players = [] } = $props();
</script>

<div class="player-list">
    <h3>Player</h3>
    
    {#each players as player}
        <PlayerCard
            {player}
        />
    {/each}
</div>

<style>
    .player-list {
        height: calc(100% - 50px);
        overflow-y: auto;
    }
</style>