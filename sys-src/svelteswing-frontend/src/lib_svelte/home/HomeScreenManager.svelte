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

    const WIDGET_MAP = {
        "Menu": Menu,
        "LobbySearchModal": LobbySearchModal,
        "LobbyCreateModal": LobbyCreateModal,
        "LobbyWaitModal": LobbyWaitModal,
        "GameModal": GameModal
    }

    function getComponentName(component) {
        for (const name in WIDGET_MAP) {
            if (WIDGET_MAP[name] === component) {
                return name;
            }
        }
        return null;
    }

    const storeWidgetName = sessionStorage.getItem("currentWidget");
    const storedLobbyId = sessionStorage.getItem("lobbyIdToJoin");
    const storedPlayers = sessionStorage.getItem("playerForGame");

    let intitialWidgets = [Menu];

    if (storeWidgetName === "GameModal" || storeWidgetName === "LobbyWaitModal") {
        intitialWidgets = [LobbySearchModal];
        sessionStorage.removeItem("currentWidget"); 
        sessionStorage.removeItem("lobbyIdToJoin");
        sessionStorage.removeItem("playerForGame");
    } else if (storeWidgetName && WIDGET_MAP[storeWidgetName]) {
        intitialWidgets = [WIDGET_MAP[storeWidgetName]];
    }

    let initialLobbyId = null;
    let initialPlayers = [];

    if (storeWidgetName !== "GameModal" && storeWidgetName !== "LobbyWaitModal") {
        if (storedLobbyId) {
            initialLobbyId = storedLobbyId;
        }
        if (storedPlayers) {
            try {
                initialPlayers = JSON.parse(storedPlayers);
            } catch (e) {
                initialPlayers = [];
            }
        }
    }

    let currentWidgets = $state(intitialWidgets)
    let lobbyIdToJoin = $state(initialLobbyId);
    let playersForGame = $state(initialPlayers);

    const OPTIONS = {
        home: () => {
            currentWidgets = [Menu];
            sessionStorage.setItem("currentWidget", "Menu");
            sessionStorage.removeItem("lobbyIdToJoin");
            sessionStorage.removeItem("playerForGame");
        },
        searchLobby: () => {
            currentWidgets = [LobbySearchModal];
            sessionStorage.setItem("currentWidget", "LobbySearchModal");
            sessionStorage.removeItem("lobbyIdToJoin");
            sessionStorage.removeItem("playersForGame");
        },
        createLobby: () => {
            currentWidgets = [LobbyCreateModal];
            sessionStorage.setItem("currentWidget", "LobbyCreateModal");
            sessionStorage.removeItem("lobbyIdToJoin");
            sessionStorage.removeItem("playersForGame");
        },
        joinLobby: (id) => {
            lobbyIdToJoin = id;
            currentWidgets = [LobbyWaitModal];
            sessionStorage.setItem("currentWidget", "LobbyWaitModal");
            sessionStorage.setItem("lobbyIdToJoin", id);
            sessionStorage.removeItem("playersForGame");
        },
        startGame: (newGameOptions, id, players) => {
            lobbyIdToJoin = id;
            playersForGame = players;

            gameOptions.mapCount = newGameOptions.mapCount;
            gameOptions.maxMapCount = newGameOptions.maxMapCount;
            currentWidgets = [GameModal];
            sessionStorage.setItem("currentWidget", "GameModal");
            sessionStorage.setItem("lobbyIdToJoin", id);
            sessionStorage.setItem("playersForGame", JSON.stringify(players));
        },
        logout: () => {
            logout();
            sessionStorage.removeItem("currentWidget");
            sessionStorage.removeItem("lobbyIdToJoin");
            sessionStorage.removeItem("playersForGame");
        }
    }

    $effect(() => {
        if (currentWidgets.length > 0) {
            const currentComponentName = getComponentName(currentWidgets[0]);
            if (currentComponentName) {
                sessionStorage.setItem("currentWidget", currentComponentName);
            }
        }
    });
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