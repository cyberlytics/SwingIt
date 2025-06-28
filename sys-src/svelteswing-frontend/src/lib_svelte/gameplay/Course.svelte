<script>
  import { getContext, onMount, setContext } from "svelte";
  import Ball from "./Ball.svelte";
  import GoalPopup from "./GoalPopup.svelte";
  import WinnerPopup from "./WinnerPopup.svelte";

  let { options, players, lobbyId } = $props();
  let userData = getContext("USER_DATA");

  //active track
	let track = $state(1);

  let gameOptions = getContext("gameOptions")

  let showPopup = $state(false);
  let popupMessage = $state("Goal Reached!");

  let contextData = $state({ // Create a state object to hold context values
        isGameActive: true,
        strokeCount: 0,
        currentTrackId: 1
    });

  export function getCurrentTrackId() { return contextData.currentTrackId };

  const handleGoalReachedCallback = getContext('handleGoalReached');
  
  setContext('gameContext', contextData);

	export function setupTrack(newTrack) {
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

  // Function to advance all players to the next track
  export function advanceToNextTrack() {
    // wait 3 seconds before advancing to the next track
    setTimeout(() => {
      const nextTrack = (track < 3) ? track + 1 : 0; // Reset to 0 to indicate the end of the game
      setupTrack(nextTrack);
    }, 3000);
  }
  
  setContext('advanceToNextTrack', advanceToNextTrack);
  setContext('showGoalPopup', displayGoalPopup);
</script>

<div id="course">
    <div class="grass"></div>

    <div class="border" id="border-top"></div>
    <div class="border" id="border-right"></div>
    <div class="border" id="border-bottom"></div>
    <div class="border" id="border-left"></div>

    {#if track === 1}

    <!-- loop through all players and add their ball-->
    {#each players as player (player.id)}
      <Ball
        startX=100
        startY=300
        playable={player.id === userData.id}
        playerName={player.name}
        playerId={player.id}
        lobbyId={lobbyId}
        />
    {/each}

    <div class="goal" id="goal1"></div>

    {:else if track === 2 && track <= Number(gameOptions.mapCount)}

      <div class="obstacle" id="obstacle-2-1"></div>
      <div class="obstacle" id="obstacle-2-2"></div>
      <div class="jumper" id="obstacle-2-3"></div>
      <div class="obstacle" id="obstacle-2-4"></div>
    
    <!-- loop through all players and add their ball-->
    {#each players as player (player.id)}
      <Ball
        startX=100
        startY=300
        playable={player.id === userData.id}
        playerName={player.name}
        playerId={player.id}
        lobbyId={lobbyId}
        />
    {/each}

      <div class="goal" id="goal2"></div>

    {:else if track === 3 && track <= Number(gameOptions.mapCount)}
      
      <div class="obstacle" id="obstacle-3-1"></div>
      <div class="obstacle" id="obstacle-3-2"></div>
      <div class="obstacle" id="obstacle-3-3"></div>
      
      <div class="booster" id="water-3-1"></div>
      <div class="water" id="water-3-2"></div>
      <div class="water" id="water-3-3"></div>
          
      <!-- loop through all players and add their ball-->
    {#each players as player (player.id)}
      <Ball
        startX=100
        startY=100
        playable={player.id === userData.id}
        playerName={player.name}
        playerId={player.id}
        lobbyId={lobbyId}
        />
    {/each}
      <div class="goal" id="goal3"></div>
    {:else}
    <!-- Show the winner here -->
     <WinnerPopup options={options} players={players} lobbyId={lobbyId}/>
    {/if}
</div>

{#if showPopup}
  <GoalPopup message={popupMessage} />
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