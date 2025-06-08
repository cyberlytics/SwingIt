<script>

    const { name: lobbyName = $bindable()} = $props(); 

</script>

<div class="filter-container">
    <h3>Lobby Name</h3>
    
    <div class="filter-group">
        <input 
            type="text" 
            placeholder="Name" 
            bind:value={lobbyName.name}
            class="name-input"
        >
    </div>
</div>

<style>
    .filter-container {
        padding-left: 1rem;
        padding-right: 1rem;
    }

    .filter-group {
        margin-bottom: 1rem;
    }

    .name-input {
        width: 90%;
        padding: 0.5rem;
        border-radius: 5px;
        border: 1px solid #ccc;
        background-color: #ffffff;
        color: black;
    }
</style>