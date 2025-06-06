<script>
    import Menu from "./HomeMenu.svelte";
    import Profile from "./HomeProfile.svelte";
    import LobbySearchModal from "../lobby/search/LobbySearchModal.svelte";
    import LobbyCreateModal from "../lobby/create/LobbyCreateModal.svelte";

    let { logout } = $props()

    // Default home widget
    let currentWidgets = $state([Menu])

    const OPTIONS = { 
        home:           ()=>{currentWidgets=[Menu]},
        searchLobby:    ()=>{currentWidgets=[LobbySearchModal]},
        createLobby:    ()=>{currentWidgets=[LobbyCreateModal]},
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

