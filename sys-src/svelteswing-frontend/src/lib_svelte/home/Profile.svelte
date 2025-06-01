<script>
    import UserIcon from "../../assets/default-user-icon.svg"
    let username = $props()
</script>


<div class="container">
    
    <div class="name-container">
        {username}
    </div>
    <div class="icon-container">
        <img src="{UserIcon}" alt="Icon" width="100" height="100"/>
    </div>
    
</div>


<style>
    .container {
        display: grid; 
        place-items: center;
        font-size: 2em;
        background-color: rgb(163, 163, 163);
        grid-template-columns: 1.4fr 0.6fr; 
        grid-template-rows: 1fr;
        gap: 0px 0px; 
        grid-template-areas: 
            "name icon"
    }
    .name-container {
        grid-area: name; 
    }
    .icon-container {
        grid-area: icon; 
    }

</style>

