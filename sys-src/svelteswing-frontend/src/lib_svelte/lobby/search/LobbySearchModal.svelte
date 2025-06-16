<script>
    import LobbyListSection from "./LobbyListSection.svelte";
    import LobbyFilterSection from "./LobbyFilterSection.svelte";
    import Button from "../../ui/Button.svelte";
    import { slide } from "svelte/transition";
    import { apiRequest } from "../../services/requests";
    import { getContext } from "svelte";

    let backendData = getContext("BACKEND_DATA")
    let userData = getContext("USER_DATA");

    let filters = $state({
        name: ''
    });
    let { options } = $props()

    let selectedLobbyId = $state(null); 
    
    let reloadLobbiesCallback = null;

    function setReloadCallback(callback) {
        reloadLobbiesCallback = callback;
    }

    function handleRefresh() {
        if (reloadLobbiesCallback) {
            reloadLobbiesCallback(); 
        }
    }

    function handleLobbySelectionFromChild(newSelectedId) {
        selectedLobbyId = newSelectedId;
    }

    async function handleJoin(selectedLobbyId) {

        await apiRequest(backendData.host + backendData.endpoints.joinLobby, {
            method: 'POST',
            body: JSON.stringify({ lobbyId: selectedLobbyId }), 
            headers: {
                "Authorization": `Bearer ${userData.token}`
            }
        });

        options.joinLobby(selectedLobbyId)
    }

    // TODO websocket live update on user leave/join
</script>

<div class="modal-container">
    <div class="modal-content">
        <div class="sections-container">
            <div class="list-section">
                <LobbyListSection filters={filters} onReload={setReloadCallback} selectedLobbyId={selectedLobbyId} onSelectLobby={handleLobbySelectionFromChild}/>
            </div>
            <div class="filter-section">
                <LobbyFilterSection bind:filters={filters}/>
            </div>
        </div>
        <div class="button-container">
            <Button variant="secondary" size="medium" handleClick={() => options.home()}>
                Back
            </Button>
            <Button variant="secondary" size="medium" handleClick={handleRefresh}>
                Refresh
            </Button>
            <Button variant="primary" size="large" width="large" disabled={!selectedLobbyId} handleClick={() => handleJoin(selectedLobbyId)}>
                JOIN
            </Button>
        </div>
    </div>
</div>

<style>
    .modal-container {
        position: fixed;
        top: 55%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 80%;
        height: 80%;
        max-width: 1200px;
        max-height: 80vh;
        background-color: #a9f39a9f;
        z-index: 1000;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 5px;
    }

    .modal-content {
        background-color: rgb(117, 84, 58);
        padding: 2rem;
        border-radius: 5px;
        width: 90%;
        height: 90%;
        max-width: 1200px;
        max-height: 80vh;
        color: white;
        display: flex;
        flex-direction: column;
    }

    .sections-container {
        display: flex;
        gap: 2rem;
        height: calc(100% - 6rem); 
        background-color: rgb(117, 84, 58);
    }

    .button-container {
        display: flex;
        justify-content: space-between;
        margin-top: auto;
    }

    .list-section {
        flex: 2;
        min-width: 0;
        background-color: rgba(255, 255, 255, 0.24);
        padding: 1rem;
        border-radius: 10px;
    }

    .filter-section {
        flex: 1;
        min-width: 250px;
        background-color: rgba(255, 255, 255, 0.24);
        border-radius: 10px;
    }

    @media (max-width: 768px) {
        .sections-container {
            flex-direction: column;
        }

        .filter-section {
            border-top: 1px solid rgba(255, 255, 255, 0.2);
            padding-top: 1rem;
        }
    }
</style>