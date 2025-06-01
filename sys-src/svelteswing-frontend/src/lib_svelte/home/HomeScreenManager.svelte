<script>
    import Menu from "./HomeMenu.svelte";
    import Profile from "./HomeProfile.svelte";
    import LobbySearchModal from "../lobby/search/LobbySearchModal.svelte";
    import AuthManager from "../authentication/AuthManager.svelte";

    let { logout } = $props()

    // Default home widget
    let currentWidgets = $state([Menu])

    const OPTIONS = { 
        home:           ()=>{currentWidgets=[Menu]},
        searchLobby:    ()=>{currentWidgets=[LobbySearchModal]},
        createLobby:    ()=>{currentWidgets=[LobbySearchModal]},
        options:        ()=>{currentWidgets=[LobbySearchModal]}, 
        logout:         ()=>{logout()}
    }

</script>

<div>
    <Profile/>
    {#each currentWidgets as widget}
        {@const Component = widget}
        <Component options={OPTIONS}/>
    {/each}
</div>

