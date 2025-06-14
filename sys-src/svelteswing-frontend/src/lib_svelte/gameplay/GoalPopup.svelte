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
        <h2>{message}</h2> <p>Awesome!</p>
        <button onclick={dismissPopup}>OK / Next Track</button>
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
        justify-content: center;
        align-items: center;
        z-index: 1000;
    }

    .goal-popup-content {
        background-color: #fff;
        padding: 30px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        text-align: center;
        max-width: 400px;
        width: 90%;
        color: #333;
    }

    .goal-popup-content h2 {
        color: #4CAF50;
        margin-bottom: 15px;
        font-size: 2em;
    }

    .goal-popup-content p {
        margin-bottom: 25px;
        font-size: 1.1em;
    }

    .goal-popup-content button {
        background-color: #4CAF50;
        color: white;
        border: none;
        padding: 12px 25px;
        border-radius: 5px;
        cursor: pointer;
        font-size: 1.1em;
        transition: background-color 0.3s ease;
    }

    .goal-popup-content button:hover {
        background-color: #45a049;
    }
</style>