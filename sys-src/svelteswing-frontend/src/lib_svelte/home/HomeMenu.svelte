<script>
    import Button from "../ui/Button.svelte";


    let { options } = $props()
    
</script>


<div class="side-menu">
    <button onclick="{() => options.searchLobby()}">Browse Lobbies</button>
    <button onclick="{() => options.createLobby()}">Create Lobby</button>
    <button onclick="{() => options.options()}">Options</button>
    <button onclick="{() => options.logout()}">Logout</button>
</div>


<style>
    .side-menu { 
        position: fixed;
        top: 0%;
        left: 0%;
        margin: 1%;
        width: 40%;
        border-radius: 10px;
        background-color: rgb(115, 88, 69);
        color: white;
        padding: 2rem 1rem;
        display: flex;
        flex-direction: column;
    }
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
    button:hover {
        background-color: rgb(221, 148, 106);
    }
    button:focus,
    button:focus-visible {
      outline: 4px auto -webkit-focus-ring-color;
    }
</style>