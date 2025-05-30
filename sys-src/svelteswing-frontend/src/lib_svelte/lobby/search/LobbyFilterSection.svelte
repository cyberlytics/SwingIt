<script>
    let filters = $state({
        name: '',
        friendsOnly: false
    });
</script>

<div class="filter-container">
    <h3>Filter</h3>
    
    <div class="filter-group">
        <input 
            type="text" 
            placeholder="Name" 
            bind:value={filters.name}
            class="name-input"
        >
    </div>

    <div class="filter-group">
        <label>
            <input 
                type="checkbox" 
                bind:checked={filters.friendsOnly}
            >
            Friends
        </label>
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