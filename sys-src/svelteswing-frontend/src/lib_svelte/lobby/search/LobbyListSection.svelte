<script>
    import LobbyCard from './LobbyCard.svelte';
    import { apiRequest } from '../../services/requests';
    import { onMount } from 'svelte';
    import { getContext } from 'svelte';

    const { filters } = $props();

    let backendData = getContext("BACKEND_DATA")
    let userData = getContext("USER_DATA")
    let lobbies = $state([]);
    let error = $state(null);

    async function loadLobbies() {
        try {
            const data = await apiRequest(backendData.host + backendData.endpoints.searchLobbys, {
                method: 'POST',
                body: JSON.stringify({ filter: filters.name }), 
                headers: {
                    "Authentication": `Bearer ${userData.token}`
                }
            });
            lobbies = data.results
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