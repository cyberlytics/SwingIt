<script>
    import Menu from "./Menu.svelte";
    import Profile from "./Profile.svelte";
</script>

<div class="container">
    <div class="menu-container">
        <Menu/>
    </div>
    <div class="profile-container">
        <Profile/>
    </div>
</div>
<style>
    .container {
        display: grid; 
        grid-template-columns: 1.2fr 0.8fr 1fr; 
        grid-template-rows: 1fr;
        gap: 0px 0px; 
        grid-template-areas: 
            "side-menu . profile"
    }
    .menu-container {
        grid-area: side-menu; 
    }
    .profile-container {
        grid-area: profile; 
    }
</style>
