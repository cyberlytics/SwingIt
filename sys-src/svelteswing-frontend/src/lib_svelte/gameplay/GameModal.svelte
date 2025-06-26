<script>
    import { getContext, onMount, onDestroy } from "svelte";
    import Chat from "../ui/Chat.svelte";
    import Course from "./Course.svelte";
    import Scoreboard from "../ui/Scoreboard.svelte"; 
    import { setContext } from "svelte";
    import { apiRequest } from "../services/requests";
  import { addTopicListener } from "../stores/websocket";

    let backendData = getContext("BACKEND_DATA")
    let userData = getContext("USER_DATA");

    let { options, selectedLobbyId, players: initialPlayers } = $props();

    let players = $state(initialPlayers.map(playerObject => ({
        id: playerObject.id,
        name: playerObject.name,
        scores: { "Track 1": 0, "Track 2": 0, "Track 3": 0 },
        finished: { "Track 1": false, "Track 2": false, "Track 3": false },
        total: 0
    })));
    let tracks = $state(["Track 1", "Track 2", "Track 3"]); // Track 4, Track 5 ...

    let courseRef;

    function calculateTotal(scores) {
        let total = 0;
        for (const track in scores) {
            if (scores[track] !== null) {
                total += scores[track];
            }
        }
        return total;
    }

    function handleGoalReached(trackId, strokeCount) {
        const currentTrackName = `Track ${trackId}`;

        let updatedPlayers = [...players]; 
        updatedPlayers[0].scores[currentTrackName] = strokeCount;
        updatedPlayers[0].total = calculateTotal(updatedPlayers[0].scores);

        players = updatedPlayers;

        sendGoalReached(trackId, strokeCount);
    }

    // mark track as finished for the player
    async function sendGoalReached(trackId, strokeCount) {
        await apiRequest(backendData.host + backendData.endpoints.goalReached, {
            method: 'POST',
            body: JSON.stringify({
                trackId: trackId,
                strokeCount: strokeCount
            }),
            headers: {
                "Authorization": `Bearer ${userData.token}`
            }
        });
    }

    setContext('handleGoalReached', handleGoalReached);

    function beforeUnloadHandler(event) {
        event.preventDefault();
        return "";
    }

    onMount(() => {
        window.addEventListener("beforeunload", beforeUnloadHandler);
    });

    onDestroy(() => {
        window.removeEventListener("beforeunload", beforeUnloadHandler);
    });

    // Listen for updates from the backend
    // this updated the scoreboard
    addTopicListener(`gameStats-${selectedLobbyId}`, (data) => {
        // data is an array with one object per player and track
        data.forEach(playerData => {
            let playerIndex = players.findIndex(player => player.id === playerData.userId);
            if (playerIndex !== -1) {
                players[playerIndex].scores[`Track ${playerData.trackId}`] = playerData.strokeCount;
                players[playerIndex].finished[`Track ${playerData.trackId}`] = playerData.finished === 1;
                players[playerIndex].total = calculateTotal(players[playerIndex].scores);
            }
        });

        // check if all players have finished the current track
        const currentTrackId = courseRef.getCurrentTrackId();
        let allFinished = players.every(player => player.finished[`Track ${currentTrackId}`]);
        if (allFinished) { 
            courseRef.advanceToNextTrack(); 
        }
    });
    
</script>

<div class="game-modal">
  <Course options={options} players={players} lobbyId={selectedLobbyId} bind:this={courseRef} />
  <div class="sidebar">
    <div class="scoreboard-container">
        <Scoreboard players={players} tracks={tracks}/>
    </div>
    <div class="chat-container">
        <Chat selectedLobbyId={selectedLobbyId} />
    </div>
  </div>
  
</div>

<style>
    .game-modal {
        margin-top: 110px;
        display: flex; 
        gap: 20px; 
        align-items: flex-start; 
    }

    .sidebar {
        display: flex;
        flex-direction: column; 
        gap: 10px; 
        width: 500px;
        height: 500px;
    }

    .chat-container {
        width: 100%; 
        max-height: 300px; 
        border: 10px solid #362920; 
        border-radius: 10px;
        background-color: #f4f4f4;
    }

    .scoreboard-container {
        width: 100%; 
        max-height: 300px; 
        border: 10px solid #362920; 
        border-radius: 10px;
        background-color: #f4f4f4;
    }

</style>