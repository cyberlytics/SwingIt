<script>
    import { fly } from 'svelte/transition'; 

    let {
        message = "Hole In One", 
        onDismiss = () => {}        
    } = $props(); 

    function dismissPopup() {
        onDismiss(); 
    }
</script>

<div class="goal-popup-overlay" transition:fly={{ y: -50, duration: 300 }}>
    <div class="goal-popup-content">
        <h2>{message}</h2> <p>Waiting for Players...</p>
        <!--<button onclick={dismissPopup}>OK / Next Track</button>-->
    </div>
</div>

<style>
    .goal-popup-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: left;
        align-items: center;
        z-index: 1000;
    }

    .goal-popup-content {
        background-color: #fff;
        padding: 10px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        text-align: center;
        width: 420px;
        color: #333;
        margin-top: 750px;
        margin-left: 595px;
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