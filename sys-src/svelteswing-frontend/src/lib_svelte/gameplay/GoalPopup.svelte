<script>
    import { fly } from 'svelte/transition'; 

    let {
        message = "Hole In One",     
    } = $props(); 
</script>

<div class="goal-popup-content" transition:fly={{ y: -50, duration: 300 }}>
    <h2>{message}</h2> 
    <p>Waiting for Players...</p>
</div>

<style>
    .goal-popup-content {
        position: absolute;
        left: 50%;
        bottom: 2rem;
        z-index: 1000;
        transform: translateX(-50%);
        background-color: #fff;
        padding: 10px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        text-align: center;
        width: 420px;
        color: #333;
    }

    .goal-popup-content h2 {
        color: #f3b079;
        margin-bottom: 15px;
        font-size: 2em;
    }

    .goal-popup-content p {
        margin-bottom: 10px;
        font-size: 1.1em;
    }

    .goal-popup-content button {
        background-color: #f3b079;
        color: white;
        border: none;
        padding: 12px 25px;
        border-radius: 5px;
        cursor: pointer;
        font-size: 1.1em;
        transition: background-color 0.3s ease;
    }

    .goal-popup-content button:hover {
        background-color: #f3b079;
    }
</style>