<script>
    import LobbyCard from './LobbyCard.svelte';
    import { apiRequest } from '../../services/requests';
    import { onMount } from 'svelte';
    import { getContext } from 'svelte';

    const { filters, onReload, selectedLobbyId, onSelectLobby } = $props();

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

            const playerCountResponse = await apiRequest(backendData.host + backendData.endpoints.playerCount, { 
                method: 'GET',
                headers: {
                    "Authentication": `Bearer ${userData.token}` 
                }
            });

            const playerCountMap = {};
            playerCountResponse.results.forEach(item => {
                playerCountMap[item.lobby_id] = item.player_count; 
            });

            lobbies = lobbies.map(lobby => ({
                ...lobby,
                player_count: playerCountMap[lobby.id] || 0 
            }));

        } catch (e) {
            error = 'Fehler beim Laden der Lobbies';
            console.error(e);
        }
    }

    function handleLobbySelection(lobbyId) {
        const newSelectedId = selectedLobbyId === lobbyId ? null : lobbyId;
        onSelectLobby(newSelectedId); 
        console.log("Lobby selected/deselected (via prop):", newSelectedId);
    }
    onMount(() => {
        loadLobbies();
    });

    $effect(() => {
        loadLobbies();
    });

    if (onReload) {
        $effect(() => {
            onReload(loadLobbies);
        });
    }

</script>

<div class="lobby-list">
    {#if error}
        <div class="error">{error}</div>
    {/if}
    
    {#each lobbies as lobby}
        <LobbyCard
            {lobby}
            isSelected={lobby.id === selectedLobbyId}
            onSelect={() => handleLobbySelection(lobby.id)}
        />
    {/each}
</div>

<style>
    .lobby-list {
        height: calc(100% - 50px);
        overflow-y: auto;
    }
</style>