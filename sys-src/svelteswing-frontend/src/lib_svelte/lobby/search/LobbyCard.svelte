<script>
    let { lobby } = $props();
</script>

<div class="lobby-card">
    <div class="lobby-name">{lobby.name}</div>
    <div class="player-count">{lobby.currentPlayers} von {lobby.maxPlayers}</div>
</div>

<style>
    .lobby-card {
        background-color: #f1f7f2;
        padding: 1rem;
        border-radius: 5px;
        margin-bottom: 0.5rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
        cursor: pointer;
        color: black;
    }

    .lobby-card:hover {
        background-color: #d0d0d0;
    }
</style>