<script>
    let { player } = $props();

</script>

<div class="player-card">
    <div class="player-name">{player.name}</div>
</div>

<style>
    .player-card {
        background-color: #f1f7f2;
        padding: 1rem;
        border-radius: 5px;
        margin-bottom: 0.5rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
        cursor: pointer;
        color: black;
        transition: background-color 0.2s ease;
        border: none;
        font: inherit;
        text-align: left;
        width: 100%; 
        box-sizing: border-box; 
    }

    .player-card:hover {
        background-color: #dd946a;
    }
</style>