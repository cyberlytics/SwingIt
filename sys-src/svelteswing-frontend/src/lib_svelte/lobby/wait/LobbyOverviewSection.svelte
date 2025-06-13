<script>

</script>

<div>
    <div class="overview-content-wrapper">
        <div class="overview-map-section">
            <h3>Map</h3>
            <div class="map-container">
                <div class="map-image">
                    [Insert Image Here]
                </div>
            </div>
        </div>
        <div class="overview-mode-section">
            <h3>Mode</h3>
            <div class="mode-container">
                [Insert Mode Here]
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

    .overview-map-section,
    .overview-mode-section {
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

    .mode-container {
        padding: 10px;
        background-color: #f1f7f2; 
        border-radius: 5px;
        color: black;
    }

    h3 {
        margin-bottom: 5px; 
    }

    @media (max-width: 480px) { 
        .overview-content-wrapper {
            flex-direction: column;
        }
        .overview-map-section,
        .overview-mode-section {
            width: 100%; 
            min-width: unset;
        }
        .mode-container {
            margin-top: 10px;
        }
    }
</style>