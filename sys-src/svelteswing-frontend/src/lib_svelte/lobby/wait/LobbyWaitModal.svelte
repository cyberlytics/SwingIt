<script>
    import LobbyPlayerSection from "./LobbyPlayerSection.svelte";
    import LobbyOverviewSection from "./LobbyOverviewSection.svelte";
    import Chat from "../../ui/Chat.svelte";
    import Button from "../../ui/Button.svelte";
    import { apiRequest } from "../../services/requests";
    import { getContext } from "svelte";
    
    let backendData = getContext("BACKEND_DATA")
    let userData = getContext("USER_DATA");

    let { options, selectedLobbyId } = $props();

    function handleDisconnect(selectedLobbyId) {

        apiRequest(backendData.host + backendData.endpoints.leaveLobby, {
            method: 'DELETE',
            body: JSON.stringify({ lobbyId: selectedLobbyId }), 
            headers: {
                "Authorization": `Bearer ${userData.token}`
            }
        });

        options.home();
    }

    function handleStartGame(selectedLobbyId) {

        // TODO call to backend

        options.startGame(selectedLobbyId);
    }

</script>

<div class="modal-container">
    <div class="modal-content">
        <div class="sections-container">
            <div class="left-column">
                <div class="overview-section">
                    <LobbyOverviewSection />
                </div>
                <div class="player-section">
                    <LobbyPlayerSection selectedLobbyId={selectedLobbyId} />
                </div>
            </div>
            <div class="chat-section">
                <Chat selectedLobbyId={selectedLobbyId} />
            </div>
        </div>
        <div class="button-container">
            <Button variant="secondary" size="medium" handleClick={() => handleDisconnect(selectedLobbyId)}>
                Disconnect
            </Button>
            <Button variant="primary" size="large" width="large" handleClick={() => handleStartGame(selectedLobbyId)}>
                GO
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

    .left-column {
        display: flex;
        flex-direction: column;
        gap: 2rem;
        flex: 1; 
        min-width: 0;
    }

    .player-section {
        flex: 1;
        background-color: rgba(255, 255, 255, 0.24);
        padding: 1rem;
        border-radius: 10px;
        min-width: 150px;
        overflow-y: auto;
    }

    .overview-section {
        flex: 0.7;
        min-width: 150px;
        background-color: rgba(255, 255, 255, 0.24);
        border-radius: 10px;
        padding: 1rem;
    }

    .chat-section {
        flex: 1;
        min-width: 250px;
        background-color: rgba(255, 255, 255, 0.24);
        border-radius: 10px;
        padding: 1rem;
    }

    .button-container {
        display: flex;
        justify-content: space-between;
        margin-top: auto;
    }

    @media (max-width: 768px) {
        .sections-container {
            flex-direction: column;
        }

        .player-section {
            border-top: 1px solid rgba(255, 255, 255, 0.2);
            padding-top: 1rem;
        }
    }
</style>