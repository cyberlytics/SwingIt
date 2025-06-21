<script>
    import Menu from "./HomeMenu.svelte";
    import Profile from "./HomeProfile.svelte";
    import LobbySearchModal from "../lobby/search/LobbySearchModal.svelte";
    import LobbyWaitModal from "../lobby/wait/LobbyWaitModal.svelte";
    import LobbyCreateModal from "../lobby/create/LobbyCreateModal.svelte";
    import GameModal from "../gameplay/GameModal.svelte";
    import { setContext } from "svelte";

    let { logout } = $props()

    let gameOptions = {
        // default config
        maxMapCount: 0,
        mapCount: 0
    };
    setContext("gameOptions", gameOptions)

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
        startGame:      (newGameOptions, id, players)=>{
            // when the game starts update the default config with the new one

            lobbyIdToJoin = id;
            playersForGame = players

            gameOptions.mapCount = newGameOptions.mapCount
            gameOptions.maxMapCount = newGameOptions.maxMapCount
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

