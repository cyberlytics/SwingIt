<script>
  import geraldGolf from './assets/GeraldGolf.svg'
  import golfCourse from './assets/GolfCourse.svg'
  import AuthManager from './lib_svelte/authentication/AuthManager.svelte';

  const BACKEND_DATA = {
    host: "http://localhost",
    endpoints: {
      login: "/api/loginUser",
      registration: "/api/registerUser"
    }
  }


</script>

<main>
  <div>
      <img src={golfCourse} class="logo-course" alt="Course Logo" />
      <img src={geraldGolf} class="logo-gerald" alt="Gerald Logo" />
  </div>
  <h1>Svelte Swing</h1>
  <div class="card">
    <AuthManager {...BACKEND_DATA}/>
  </div>
</main>

<style> 
  .logo-gerald {
    height: 6em;
    padding: 1.5em;
    will-change: filter;
    transition: filter 300ms;
  }
  .logo-course {
    height: 6em;
    padding: 1.5em;
    will-change: filter;
    transition: filter 300ms;
  }
  .logo-gerald:hover {
    filter: drop-shadow(0 0 2em #646cffaa);
  }
  .logo-course:hover {
    filter: drop-shadow(0 0 2em #47df53aa);
  }
</style>
