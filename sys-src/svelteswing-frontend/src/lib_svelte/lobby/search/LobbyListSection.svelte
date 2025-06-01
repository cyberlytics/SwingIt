<script>
    import LobbyCard from './LobbyCard.svelte';
    import { searchLobbies } from '../../services/lobbyService';
    import { onMount } from 'svelte';

    const { filters } = $props();

    let lobbies = $state([]);
    let error = $state(null);

    async function loadLobbies() {
        try {
            lobbies = await searchLobbies(filters);
        } catch (e) {
            error = 'Fehler beim Laden der Lobbies';
            console.error(e);
        }
    }

    onMount(() => {
        loadLobbies();
    });

    $effect(() => {
        loadLobbies();
    });

</script>

<div class="lobby-list">
    {#if error}
        <div class="error">{error}</div>
    {/if}
    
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