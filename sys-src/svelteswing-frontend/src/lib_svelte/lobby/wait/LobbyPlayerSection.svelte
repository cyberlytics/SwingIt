<script>
    import PlayerCard from "./PlayerCard.svelte";
    import { apiRequest } from '../../services/requests';
    import { onMount } from 'svelte';
    import { getContext } from 'svelte';

    let players = $state([]);
    let backendData = getContext("BACKEND_DATA")
    let userData = getContext("USER_DATA")
    let error = $state(null);

    let { selectedLobbyId } = $props();

    async function loadPlayers(lobby_id) {
        try {
            const data = await apiRequest(backendData.host + backendData.endpoints.playerNames, {
                method: 'POST',
                body: JSON.stringify({ lobby_id: lobby_id }), 
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${userData.token}`
                }
            });
            players = data.playerNames;

        } catch (e) {
            error = 'Fehler beim Laden der Lobbies';
            console.error(e);
        }
    }

     onMount(() => {
        loadPlayers(selectedLobbyId);
    });

// TODO websocket connection to update player list in real-time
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