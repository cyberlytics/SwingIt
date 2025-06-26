<script>
  import AuthManager from './lib_svelte/authentication/AuthManager.svelte';
  import HomeScreenManager from './lib_svelte/home/HomeScreenManager.svelte';
  import { BACKEND_DATA } from './lib_svelte/services/requests';
  import { setContext } from 'svelte';
  import { getWebSocketManager } from './lib_svelte/stores/websocket';


  let userData = $state({
    id: 0,
    username: "",
    token: ""
  })

  setContext("BACKEND_DATA", BACKEND_DATA)
  setContext("USER_DATA", userData)

  let isAuthenticated = $state(false)

  function handleAuthSuccess() {
    isAuthenticated = true;
    getWebSocketManager(BACKEND_DATA, userData);
  }

</script>

<main>

  {#if isAuthenticated == false}
    <h1>Svelte Swing</h1>
    <div class="auth">
      <AuthManager onSuccess={handleAuthSuccess} userData={userData}/>
    </div>
  {:else}
    <HomeScreenManager logout={() => {isAuthenticated = false}}/>
  {/if}


  
</main>

<style> 

  :global(body) {
    background-image: url("/golf-course-background.jpg");
    background-size: cover;           
    background-repeat: no-repeat;     
    background-position: center;      
    margin: 0;                        
    min-height: 100vh;
  }

  .auth {
    margin: 0;
    display: flex;
    min-width: 320px;
    min-height: 50vh;
    justify-content: center;
  }
</style>
