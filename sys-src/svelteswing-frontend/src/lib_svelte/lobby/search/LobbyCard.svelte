<script>
    let { lobby, isSelected, onSelect } = $props();
</script>

<button
    type="button" class="lobby-card"
    class:selected={isSelected}
    onclick={onSelect}
>
    <div class="lobby-name">{lobby.name}</div>
    <div class="player-count">Players: {lobby.player_count}/4</div>
</button>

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
        transition: background-color 0.2s ease;
        border: none;
        font: inherit;
        text-align: left;
        width: 100%; 
        box-sizing: border-box; 
    }

    .lobby-card:hover {
        background-color: #d0d0d0;
    }

    .lobby-card.selected {
        background-color: #f3b079; 
        border: 2px solid rgb(245, 168, 105); 
        box-shadow: 0 0 8px #ffd3b0; 
    }
</style>