<script>
  import geraldGolf from './assets/GeraldGolf.svg'
  import golfCourse from './assets/GolfCourse.svg'
  import Request from './lib_svelte/Request.svelte'
</script>

<main>
  <div>
      <img src={geraldGolf} class="logo-gerald" alt="Gerald Logo" />
      <img src={golfCourse} class="logo-course" alt="Course Logo" />
  </div>
  <h1>Vite + Svelte</h1>

  <div class="card">
    <Request />
  </div>
</main>

<style>
  .logo-gerald {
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
