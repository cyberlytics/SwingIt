<script>
    import LobbyCard from './LobbyCard.svelte';
    
    let lobbies = $state([
        { name: 'Lobby 1', currentPlayers: 3, maxPlayers: 4 },
        { name: 'Lobby 2', currentPlayers: 0, maxPlayers: 4 },
    ]);
</script>

<div class="lobby-list">
    {#each lobbies as lobby}
        <LobbyCard {lobby}/>
    {/each}
</div>

<style>
    .lobby-list {
        height: calc(100% - 50px);
        overflow-y: auto;
    }
</style>