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
        color: black;
        border-radius: 8px;
        border: 1px solid transparent;
        padding: 0.6em 1.2em;
        font-size: 2em;
        font-weight: 500;
        background-color: rgb(212, 189, 175);
        cursor: pointer;
        transition: border-color 0.25s;
        margin-bottom: 1rem;
    }
    .side-menu { 
        border-radius: 10px;
        background-color: rgb(115, 88, 69);
        color: white;
        padding: 2rem 1rem;
        display: flex;
        flex-direction: column;
    }
    button:hover {
        background-color: rgb(221, 148, 106);
    }
    button:focus,
    button:focus-visible {
      outline: 4px auto -webkit-focus-ring-color;
    }
</style>