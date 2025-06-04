<script>
  import AuthManager from './lib_svelte/authentication/AuthManager.svelte';
  import HomeScreenManager from './lib_svelte/home/HomeScreenManager.svelte';
  import { BACKEND_DATA } from './lib_svelte/services/requests';
  import { setContext } from 'svelte';

  let userData = $state({
    username: "",
    token: ""
  })

  setContext("BACKEND_DATA", BACKEND_DATA)
  setContext("USER_DATA", userData)

  let isAuthenticated = $state(false)

  function showHome() {
    isAuthenticated = true
  }

</script>

<main>

  {#if isAuthenticated == false}
    <h1>Svelte Swing</h1>
    <div class="auth">
      <AuthManager onSuccess={showHome} userData={userData}/>
    </div>
  {:else}
    <HomeScreenManager logout={() => {isAuthenticated = false}}/>
  {/if}


  
</main>

<style> 

  :global(body) {
    background-image: url("https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fstatic.vecteezy.com%2Fsystem%2Fresources%2Fpreviews%2F000%2F520%2F607%2Foriginal%2Fa-golf-course-vector.jpg&f=1&nofb=1&ipt=e9fd555d9584945165a1c74bca8e80113e05a45f84005106453e494bcc9ddea0");
    background-size: cover;           /* Ensures the image covers the entire screen */
    background-repeat: no-repeat;     /* Prevents tiling */
    background-position: center;      /* Centers the image */
    margin: 0;                        /* Removes default margin */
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
