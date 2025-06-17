<script>
    import Menu from "./HomeMenu.svelte";
    import Profile from "./HomeProfile.svelte";
    import LobbySearchModal from "../lobby/search/LobbySearchModal.svelte";
    import LobbyWaitModal from "../lobby/wait/LobbyWaitModal.svelte";
    import LobbyCreateModal from "../lobby/create/LobbyCreateModal.svelte";
    import GameModal from "../gameplay/GameModal.svelte";
    import { setContext } from "svelte";

    let { logout } = $props()

    let gameOptions = $state({
        // default config
        maxMapCount: 0,
        mapCount: 0
    });
    setContext("gameOptions", gameOptions)

    // Default home widget
    let currentWidgets = $state([Menu])

    let lobbyIdToJoin = $state(null);

    const OPTIONS = { 
        home:           ()=>{currentWidgets=[Menu]},
        searchLobby:    ()=>{currentWidgets=[LobbySearchModal]},
        createLobby:    ()=>{currentWidgets=[LobbyCreateModal]},
        joinLobby:      (id)=>{lobbyIdToJoin = id; currentWidgets=[LobbyWaitModal]},
        options:        ()=>{currentWidgets=[LobbySearchModal]},
        startGame:      (newGameOptions)=>{
            // when the game starts update the default config with the new one
            gameOptions.mapCount += Number(newGameOptions.mapCount)
            gameOptions.maxMapCount += Number(newGameOptions.maxMapCount)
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
        {:else}
            <Component options={OPTIONS}/>
        {/if}
    {/each}
</div>

