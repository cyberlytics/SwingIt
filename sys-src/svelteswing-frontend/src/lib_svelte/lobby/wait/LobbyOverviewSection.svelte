<script>
    import { onMount } from "svelte";


    // temporary max value
    // should be set dynamicly depending on map count

    let { gameOptions = $bindable() } = $props()
    
</script>

<div>
    <div class="overview-content-wrapper">
        <div class="overview-map-section">
            <h3>Settings</h3>
            <div class="map-container">
                <div class="map-image">
                    <h3>
                        Number of Maps
                    </h3>
                    <p>
                        {gameOptions.mapCount}
                    </p>
                    <div class="slidecontainer">
                        <input type="range" min="1" max="{gameOptions.maxMapCount}" bind:value="{gameOptions.mapCount}">
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<style>
    .overview-content-wrapper {
        display: flex;
        gap: 1rem; 
        flex-wrap: wrap; 
        align-items: flex-start; 
    }

    .overview-map-section {
        flex: 1; 
        min-width: 120px; 
    }

    .map-container {
        width: 100%;
        height: auto; 
        display: flex;
        justify-content: center;
        align-items: center;
        color: black;
    }

    .map-image {
        width: 100%;
        height: 100%;
        background-color: #f1f7f2; 
        border-radius: 5px;
        padding: 10px;
    }

    h3 {
        margin-bottom: 5px; 
    }

    @media (max-width: 480px) { 
        .overview-content-wrapper {
            flex-direction: column;
        }
        .overview-map-section {
            width: 100%; 
            min-width: unset;
        }
    }
</style>