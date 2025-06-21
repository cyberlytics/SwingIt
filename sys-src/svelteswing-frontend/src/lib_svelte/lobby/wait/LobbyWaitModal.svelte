<script>
    import LobbyPlayerSection from "./LobbyPlayerSection.svelte";
    import LobbyOverviewSection from "./LobbyOverviewSection.svelte";
    import Chat from "../../ui/Chat.svelte";
    import Button from "../../ui/Button.svelte";
    import { onMount } from "svelte";
    import { apiRequest } from "../../services/requests";
    import { getContext } from "svelte";
    import { addTopicListener } from "../../stores/websocket";
    
    let gameOptions = $state({
        // default config
        // should be loaded dynamicly
        maxMapCount: 3,
        mapCount: 3
    })
    let error = null
    let backendData = getContext("BACKEND_DATA")
    let userData = getContext("USER_DATA");

    let { options, selectedLobbyId } = $props();

    let isOwner = $state()

    let players = $state([]); 

    async function loadPlayers(lobby_id) {
        try {
            const data = await apiRequest(backendData.host + backendData.endpoints.playerNames, {
                method: 'POST',
                body: JSON.stringify({ lobby_id: lobby_id }), 
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${userData.token}`
                }
            });
            players = data.players;

        } catch (e) {
            error = 'Fehler beim Laden der Lobbies';
            console.error(e);
        }
    }

    onMount(() => {
        // todo optionSetup
        // loadMapOptions()

        checkOwnership()
        loadPlayers(selectedLobbyId);
    })

    addTopicListener("userJoined", (data) => {
        console.log("User joined:", [{data: data, lobbyId: data.lobbyId, selectedLobbyId: selectedLobbyId}]);
        if (data.lobbyId === selectedLobbyId) {
            loadPlayers(selectedLobbyId);
        }
    });

    addTopicListener("userDisconnected", (data) => {
        console.log("User dis:", [{data: data, lobbyId: data.lobbyId, selectedLobbyId: selectedLobbyId}]);
        if (data.lobbyId === selectedLobbyId) {
            loadPlayers(selectedLobbyId);
        }
    });

    async function checkOwnership() {
        checkOwnershipCall()
    })

    // websocket connection for real-time updates
    const socket = new WebSocket(backendData.websocket, [userData.token]);
    socket.onmessage = async (event) => {
        const data = JSON.parse(event.data);
        if(data.topic !== `start_${selectedLobbyId}`) return; // ignore other topics

        try{
            // after all clients (lobby owner included) received the start signal
            // the options are loaded from the server and the game starts on every client
            await getOptionsCall()
            options.startGame(gameOptions)    
        }catch(e){
            console.log(e)
        }
    };

    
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
    async function handleStartGame() {
        // if the owner clicks the start button the options will be written to the database
        if (isOwner) {
            try{
                await setOptionsCall()
            }catch(e){
                console.log(e)
            }
            // only if it was sucessfull the game can be started
            try{
                await startGameCall()
            }catch(e){
                console.log(e)
            }
        }
    }
    // only the owner can update the track options in the database on the server 
    async function setOptionsCall(){
        await apiRequest(backendData.host + backendData.endpoints.setOptions, {
            method: 'POST',
            body: JSON.stringify({
                lobbyId: selectedLobbyId,
                trackCount: gameOptions.mapCount
            }),
            headers: {
                "Authorization": `Bearer ${userData.token}`
            }
        });
    }
    // all clients will call getOptions to update local options
    async function getOptionsCall() {
        const data = await apiRequest(backendData.host + backendData.endpoints.getOptions, {
            method: 'POST',
            body: JSON.stringify({
                lobbyId: selectedLobbyId,
            }),
            headers: {
                "Authorization": `Bearer ${userData.token}`
            }
        });
        gameOptions.mapCount = data.track_count
    }
    // all clients will receive start signal
    async function startGameCall() {
        await apiRequest(backendData.host + backendData.endpoints.startGame, {
            method: 'POST',
            body: JSON.stringify({
                lobbyId: selectedLobbyId
            }),
            headers: {
                "Authorization": `Bearer ${userData.token}`
            }
        });
    }

    async function checkOwnershipCall() {
        try{
            await apiRequest(backendData.host + backendData.endpoints.checkOwnership, {
                method: 'POST',
                body: JSON.stringify({
                    lobbyId: selectedLobbyId
                }),
                headers: {
                    "Authorization": `Bearer ${userData.token}`
                }
            });
            isOwner = true
        } catch (e){
            isOwner = false
        }
        
    }
    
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

    async function handleStartGame(selectedLobbyId) {
        
        // TODO call to backend
        if (isOwner) {
            try{
                await apiRequest(backendData.host + backendData.endpoints.startGame, {
                    method: 'POST',
                    body: JSON.stringify({
                        lobbyId: selectedLobbyId
                    }),
                    headers: {
                        "Authorization": `Bearer ${userData.token}`
                    }
                });
            } catch (e){
                console.log(e)
            }

        }
    }

    
    // websocket connection for real-time updates
    addTopicListener(`start_${selectedLobbyId}`, () => {
        options.startGame(selectedLobbyId, players);
        console.log(players)
    });

</script>

<div class="modal-container">
    <div class="modal-content">
        <div class="sections-container">
            <div class="left-column">
                {#if isOwner}
                <div class="overview-section">
                    <LobbyOverviewSection bind:gameOptions/>
                </div>
                {/if}
                <div class="player-section">
                    <LobbyPlayerSection players={players} />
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
            {#if isOwner}
            <Button variant="primary" size="large" width="large" handleClick={handleStartGame(selectedLobbyId)}>
                GO
            </Button>
            {/if}
            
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