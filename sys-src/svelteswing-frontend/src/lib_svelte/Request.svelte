<script>
  const url = "http://localhost:8080/hello"

  let msg = $state("no data")

  function callServer(){

    fetch(url).then(async resp => {
      if (resp.ok) {
        const apiData = (await resp.json())
        msg = apiData["msg"]
      } else {
        console.log(resp.statusText)
      }
    })
  }

</script>

<div>
  <button onclick={callServer}>
    GetData
  </button>
  <div class="apiData">
    {msg}
  </div>
</div>


<style>
  .apiData {
    margin: 50px;
  }
</style>
