<script>
    const OPTIONS = [ 
        "Browse Games", 
        "Create Game", 
        "Options", 
        "Logout" 
    ]
    
    
</script>


<div class="side-menu">
    {#each OPTIONS as option }
        <button>
            {option}
        </button>
    {/each}
</div>


<style>
    button {
        color: aliceblue;
        border-radius: 8px;
        border: 1px solid transparent;
        padding: 0.6em 1.2em;
        font-size: 2em;
        font-weight: 500;
        background-color: #363636;
        cursor: pointer;
        transition: border-color 0.25s;
        margin-bottom: 1rem;
    }
    .side-menu { 
        background-color: #cfcfcf;
        color: white;
        padding: 2rem 1rem;
        display: flex;
        flex-direction: column;
    }
    button:hover {
        background-color: black;
    }
    button:focus,
    button:focus-visible {
      outline: 4px auto -webkit-focus-ring-color;
    }
</style>