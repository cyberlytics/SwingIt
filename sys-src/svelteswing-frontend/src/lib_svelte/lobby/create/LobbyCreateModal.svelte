<script>
    import LobbyListSection from "./LobbyListSection.svelte";
    import LobbyOptionsSection from "./LobbyOptionsSection.svelte";
    import Button from "../../ui/Button.svelte";
    import { getContext } from "svelte";
    import { apiRequest } from "../../services/requests";


    let userData = getContext("USER_DATA")
    let backendData = getContext("BACKEND_DATA")

    let lobbyName = $state({
        name: `${userData.username}'s Lobby` 
    });
    let { options } = $props()

    let selectedMapId = $state(null); 
    
    function handleMapSelectionFromChild(newSelectedId) {
        selectedMapId = newSelectedId;
    }

    async function handleCreateLobby() {
        if (selectedMapId) {
        try {
            const data = await apiRequest(backendData.host + backendData.endpoints.createLobby, {
                method: 'POST',
                body: JSON.stringify({
                    id: selectedMapId,
                    name: lobbyName.name
                }),
                headers: {
                    "Authorization": `Bearer ${userData.token}`
                }
            });

        } catch (e) {
            console.error(e);
        }
        }
    }
     
</script>

<div class="modal-container">
    <div class="modal-content">
        <div class="sections-container">
            <div class="list-section">
                <LobbyListSection selectedMapId={selectedMapId} onSelectMap={handleMapSelectionFromChild}/>
            </div>
            <div class="filter-section">
                <LobbyOptionsSection bind:name={lobbyName}/>
            </div>
        </div>
        <div class="button-container">
            <Button variant="secondary" size="medium" handleClick={() => options.home()}>
                ← Back
            </Button>
            <Button variant="primary" size="large" width="large" disabled={!selectedMapId} handleClick={handleCreateLobby}>
                CREATE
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
        flex: 1;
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