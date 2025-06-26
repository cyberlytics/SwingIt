<script>
  import AuthManager from './lib_svelte/authentication/AuthManager.svelte';
  import HomeScreenManager from './lib_svelte/home/HomeScreenManager.svelte';
  import { BACKEND_DATA } from './lib_svelte/services/requests';
  import { onMount, setContext } from 'svelte';
  import { getWebSocketManager } from './lib_svelte/stores/websocket';

  const initialToken = sessionStorage.getItem("token");
  const initialUsername = sessionStorage.getItem("username");
  const initialId = Number(sessionStorage.getItem("id"));

  let userData = $state({
    id: initialId,
    username: initialUsername,
    token: initialToken
  })

  let isAuthenticated = $state(!!(initialToken && initialUsername && initialId));

  onMount(() => {
    if (isAuthenticated) {
      getWebSocketManager(BACKEND_DATA, userData);
    }
  });

  setContext("BACKEND_DATA", BACKEND_DATA)
  setContext("USER_DATA", userData)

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
    <HomeScreenManager logout={() => {
        isAuthenticated = false;
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("username");
        sessionStorage.removeItem("id");
        userData.token = "";
        userData.username = "";
        userData.id = 0;
    }} />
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
