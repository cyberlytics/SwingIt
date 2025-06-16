<script>
    import Menu from "./HomeMenu.svelte";
    import Profile from "./HomeProfile.svelte";
    import LobbySearchModal from "../lobby/search/LobbySearchModal.svelte";
    import LobbyWaitModal from "../lobby/wait/LobbyWaitModal.svelte";
    import LobbyCreateModal from "../lobby/create/LobbyCreateModal.svelte";
    import GameModal from "../gameplay/GameModal.svelte";
    import AuthManager from "../authentication/AuthManager.svelte";

    let { logout } = $props()

    // Default home widget
    let currentWidgets = $state([Menu])

    let lobbyIdToJoin = $state(null);
    let playersForGame = $state([]);

    const OPTIONS = { 
        home:           ()=>{currentWidgets=[Menu]},
        searchLobby:    ()=>{currentWidgets=[LobbySearchModal]},
        createLobby:    ()=>{currentWidgets=[LobbyCreateModal]},
        joinLobby:      (id)=>{lobbyIdToJoin = id; currentWidgets=[LobbyWaitModal]},
        options:        ()=>{currentWidgets=[LobbySearchModal]},
        startGame:     (id, players)=>{
            lobbyIdToJoin = id; 
            playersForGame = players;
            currentWidgets=[GameModal]
        },
        logout:         ()=>{logout()}
    }

</script>

<div>
    <Profile/>
    <Profile/>
    {#each currentWidgets as widget}
        {@const Component = widget}
        {#if Component === LobbyWaitModal}
            <Component options={OPTIONS} selectedLobbyId={lobbyIdToJoin}/>
        {:else if Component === GameModal}
            <Component options={OPTIONS} selectedLobbyId={lobbyIdToJoin} players={playersForGame}/>
        {:else}
            <Component options={OPTIONS}/>
        {/if}
    {/each}
</div>

