<script>
  import { getContext, setContext } from "svelte";
  import Ball from "./Ball.svelte";
  import GoalPopup from "./GoalPopup.svelte";

  let { players } = $props();
  let userData = getContext("USER_DATA");

  console.log("user data", userData);
  console.log("Course players:", players);

  //active track
	let track = $state(1);

  let showPopup = $state(false);
  let popupMessage = $state("Goal Reached!");

  let contextData = $state({ // Create a state object to hold context values
        isGameActive: true,
        strokeCount: 0,
        currentTrackId: 1
    });

  const handleGoalReachedCallback = getContext('handleGoalReached');
  
  setContext('gameContext', contextData);

  

	function setupTrack(newTrack) {
    track = newTrack;
    showPopup = false; 
    contextData.isGameActive = true; // reset game state
    contextData.strokeCount = 0;
    contextData.currentTrackId = newTrack;
	}

  function displayGoalPopup(finalStrokeCount) {
    showPopup = true;
    contextData.isGameActive = false; // pause game state
    if (finalStrokeCount === 1) { 
            popupMessage = `Hole in One!`;
        } else {
            popupMessage = `Goal reached! Strokes: ${finalStrokeCount}`; 
        }

        handleGoalReachedCallback(contextData.currentTrackId, finalStrokeCount);
  }

  function dismissGoalPopup() {
    showPopup = false;
    if (track < 3) { 
        setupTrack(track + 1);
    } else {
        setupTrack(1);
    }
  }

  setContext('showGoalPopup', displayGoalPopup);
</script>

<div id="course">
    <div class="grass"></div>

    <div class="border" id="border-top"></div>
    <div class="border" id="border-right"></div>
    <div class="border" id="border-bottom"></div>
    <div class="border" id="border-left"></div>

    {#if track === 1}

    <!-- TODO loop all players and add a ball-->
    {#each players as player (player.id)}
      <Ball
        startX=100
        startY=300
        playable={player.id === userData.id}
        playerName={player.name}
        playerId={player.id}
        />
    {/each}

    
    <!-- <Ball startX={100} startY={300} playable={true} />
    <Ball startX={200} startY={200} playable={false} />
    <Ball startX={300} startY={300} playable={false} /> -->
    <div class="goal" id="goal1"></div>

    {:else if track === 2}

      <div class="obstacle" id="obstacle-2-1"></div>
      <div class="obstacle" id="obstacle-2-2"></div>
      <div class="jumper" id="obstacle-2-3"></div>
      <div class="obstacle" id="obstacle-2-4"></div>
    
      <Ball startX=100 startY=300/>
      <div class="goal" id="goal2"></div>

    {:else if track === 3}
      
      <div class="obstacle" id="obstacle-3-1"></div>
      <div class="obstacle" id="obstacle-3-2"></div>
      <div class="obstacle" id="obstacle-3-3"></div>
      
      <div class="booster" id="water-3-1"></div>
      <div class="water" id="water-3-2"></div>
      <div class="water" id="water-3-3"></div>

      <Ball startX=100 startY=100/>
      <div class="goal" id="goal3"></div>

    {/if}
</div>

{#if showPopup}
  <GoalPopup message={popupMessage} onDismiss={dismissGoalPopup} />
{/if}

<!--<p>{strokeDisplay}</p>-->

<style>

/* Styles for all tracks */

#course
{
  width: 1000px;
  height: 600px;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
}

#course *
{
  position: absolute;
  z-index: 2;
  border: none!important;
}

.grass
{
  top: 0;
  left: 0;
  z-index: 1!important;
  width: 100%;
  height: 100%;
  background-color: #6E9861;
}

.border {
  z-index: 5!important;
  background-color: #362920;
}

#border-top {
  width: 1000px;
  height: 20px;
  top: 0;
  left: 0;
}

#border-bottom {
  width: 1000px;
  height: 20px;
  bottom: 0;
  left: 0;
}

#border-left {
  width: 20px;
  height: 600px;
  top: 0;
  left: 0;
}

#border-right {
  width: 20px;
  height: 600px;
  top: 0;
  right: 0;
}

.booster{
  background-color: #dd9048;
  border-radius: 30px;
}

.water {
  background-color: #5ACEEE;
  border-radius: 30px;
}

.obstacle {
  background-color: #735845;
}

.jumper {
  background-color: #e91616;
}


.goal {
  width: 50px;
  height: 50px;
  background-color: #2C2C2C;
  border-radius: 50%;
  z-index: 3!important;
}

/* Styles for track 1 */

#goal1 {
  top: 280px;
  left: 850px;
}

/* Styles for track 2 */

#goal2 {
  top: 280px;
  left: 850px;
}

#obstacle-2-1 {
  width: 400px;
  height: 200px;
  top: 400px;
  left: 0px;
}

#obstacle-2-2 {
  width: 150px;
  height: 200px;
  top: 200px;
  left: 250px;
}

#obstacle-2-3 {
  width: 400px;
  height: 200px;
  top: 0px;
  left: 600px;
}

#obstacle-2-4 {
  width: 150px;
  height: 200px;
  top: 200px;
  left: 600px;
}

/* Styles for track 3 */

#goal3 {
  top: 510px;
  left: 900px;
}

#obstacle-3-1 {
  width: 110px;
  height: 40px;
  top: 320px;
  left: 90px;
}

#obstacle-3-2 {
  width: 40px;
  height: 300px;
  top: 160px;
  left: 200px;
}

#obstacle-3-3 {
  width: 630px;
  height: 40px;
  top: 460px;
  left: 200px;
}

#water-3-1 {
  width: 300px;
  height: 150px;
  top: 250px;
  left: 400px;
}

#water-3-2 {
  width: 200px;
  height: 160px;
  top: 40px;
  left: 680px;
}

#water-3-3 {
  width: 160px;
  height: 120px;
  top: 140px;
  left: 770px;
}

</style>