<script>
    import MapCard from './MapCard.svelte';
    import { apiRequest } from '../../services/requests';
    import { onMount } from 'svelte';
    import { getContext } from 'svelte';

    const { selectedMapId, onSelectMap } = $props();

    let backendData = getContext("BACKEND_DATA")
    let userData = getContext("USER_DATA")
    let maps = $state([]);
    let error = $state(null);

    async function loadMaps() {
        try {
            const data = await apiRequest(backendData.host + backendData.endpoints.getMaps, {
                method: 'GET',
                headers: {
                    "Authorization": `Bearer ${userData.token}`
                }
            });
            maps = data.results

            maps = maps.map(lobby => ({
                ...lobby,
            }));

        } catch (e) {
            error = 'Fehler beim Laden der Maps';
            console.error(e);
        }
    }

    function handleMapSelection(lobbyId) {
        const newSelectedId = selectedMapId === lobbyId ? null : lobbyId;
        onSelectMap(newSelectedId); 
        console.log("Lobby selected/deselected (via prop):", newSelectedId);
    }
    onMount(() => {
        loadMaps();
    });

</script>

<div class="lobby-list">
    {#if error}
        <div class="error">{error}</div>
    {/if}
    
    {#each maps as map}
        <MapCard map={map} 
                 isSelected={map.id === selectedMapId}
                 onSelect={() => handleMapSelection(map.id)}
        />
    {/each}
</div>

<style>
    .lobby-list {
        height: calc(100% - 50px);
        overflow-y: auto;
    }
</style>