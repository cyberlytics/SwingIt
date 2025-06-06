<script>
    import { getContext } from "svelte";
    import UserIcon from "../../assets/default-user-icon.png"
    let userData = getContext("USER_DATA")
</script>


<div class="container">
    
    <div class="name-container">
        {userData.username}
    </div>
    <div class="icon-container">
        <img src="{UserIcon}" alt="Icon" width="100" height="100"/>
    </div>
    
</div>


<style>
    .container {
        position: fixed;
        top: 0%;
        right: 0%;
        margin: 1%;
        width: 40%;
        display: grid; 
        border-radius: 10px;
        place-items: center;
        font-size: 2em;
        background-color: rgb(117, 84, 58);
        grid-template-columns: 1.4fr 0.6fr; 
        grid-template-rows: 1fr;
        gap: 0px 0px; 
        grid-template-areas: 
            "name icon"
    }
    .name-container {
        grid-area: name; 
        color: white;
    }
    .icon-container {
        grid-area: icon; 
    }

</style>

