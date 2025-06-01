<script>
    import Menu from "./HomeMenu.svelte";
    import Profile from "./HomeProfile.svelte";
    import LobbySearchModal from "../lobby/search/LobbySearchModal.svelte";

    const OPTIONS = [ 
        "Browse Games", 
        "Create Game", 
        "Options", 
        "Logout" 
    ]

    let widgetCollection = {
        homeWidget: [
            Menu
        ],
        lobbySearchWidget: [
            LobbySearchModal
        ],
    }

    // Defautl home widget
    let currentWidgets = $state(widgetCollection.homeWidget)

    function transistionTo(widgets) {
        switch(widgets) {
            case OPTIONS[0]:{
                currentWidgets = widgetCollection.lobbySearchWidget
            }
            case OPTIONS[1]:{
                currentWidgets = widgetCollection.lobbySearchWidget
            }
            case OPTIONS[2]:{
                currentWidgets = widgetCollection.lobbySearchWidget
            }
            case OPTIONS[3]:{
                currentWidgets = widgetCollection.lobbySearchWidget
            }
        }
    }


</script>

<div>
    <Profile/>
    {#each currentWidgets as widget}
        {@const Component = widget}
        <Component options={OPTIONS} transition={transistionTo}/>
    {/each}
</div>

