<script>
    import Chat from "../ui/Chat.svelte";
    import Course from "./Course.svelte";
    import Scoreboard from "../ui/Scoreboard.svelte"; 

    let { selectedLobbyId } = $props();
</script>

<div class="game-modal">
  <Course />
  <div class="sidebar">
    <div class="scoreboard-container">
        <Scoreboard />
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