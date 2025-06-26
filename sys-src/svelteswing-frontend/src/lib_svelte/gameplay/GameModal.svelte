<script>
    import { getContext, onMount, onDestroy } from "svelte";
    import Chat from "../ui/Chat.svelte";
    import Course from "./Course.svelte";
    import Scoreboard from "../ui/Scoreboard.svelte"; 
    import { setContext } from "svelte";

    let { options, selectedLobbyId, players: initialPlayers } = $props();

    let players = $state(initialPlayers.map(playerObject => ({
        id: playerObject.id,
        name: playerObject.name,
        scores: { "Track 1": 0, "Track 2": 0, "Track 3": 0 },
        total: 0
    })));
    let tracks = $state(["Track 1", "Track 2", "Track 3"]); // Track 4, Track 5 ...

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
</script>

<div class="game-modal">
  <Course options={options} players={players} lobbyId={selectedLobbyId} />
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