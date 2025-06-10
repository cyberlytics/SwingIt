<script>
  //active track
	let track = 1;

	let ball, startX, startY, velocityX = 0, velocityY = 0;
	let animationFrame;

	$: {
		setTimeout(() => setupTrack(track), 0); //wait for DOM to update after track change
	}

	function setupTrack(newTrack) {
    //changes track and sets up EventListeners for the new golfball

    track = newTrack;
		cancelAnimationFrame(animationFrame);

		const ballId = `ball${track}`;
		ball = document.getElementById(ballId);

		if (!ball) return;

		ball.addEventListener("mousedown", onMouseDown);
		document.addEventListener("mouseup", onMouseUp);
	}

	function onMouseDown(e) {
    //saves origin of cursor when the ball was clicked on

		if (!ball) return;

		startX = e.clientX;
		startY = e.clientY;
	}

	function onMouseUp(e) {
    //gets difference between origin and current cursor

		const dx = e.clientX - startX;
		const dy = e.clientY - startY;

		//turn direction around and multiply with constant golfball speed multiplier
		velocityX = -dx * 0.1;
		velocityY = -dy * 0.1;

		moveBall();
	}

	function moveBall() {
    //transfers relative coordinates of the golfball to the animation handler

		if (!ball) return;

		let rect = ball.getBoundingClientRect();
		let parentRect = document.getElementById("course").getBoundingClientRect();
		let x = rect.left - parentRect.left;
		let y = rect.top - parentRect.top;

		animationFrame = requestAnimationFrame(() => updatePosition(x, y));
	}

  function updatePosition(x, y) {
		//update position
		x += velocityX;
		y += velocityY;

		//friction
		velocityX *= 0.98;
		velocityY *= 0.98;

		//collision with borders (should be ok since widget won´t be scalable)
		if (x <= 20 || x >= 980 - 20) velocityX *= -0.8;
		if (y <= 20 || y >= 580 - 20) velocityY *= -0.8;

		//ball mustn´t leave course
		x = Math.max(20, Math.min(980 - 20, x));
		y = Math.max(20, Math.min(580 - 20, y));

		ball.style.left = `${x}px`;
		ball.style.top = `${y}px`;

    //if velocity is still quite high, call the animation handler again
		if (Math.abs(velocityX) > 0.5 || Math.abs(velocityY) > 0.5) {
			animationFrame = requestAnimationFrame(() => updatePosition(x, y));
		}
	}
</script>


<button on:click={() => setupTrack(1)}>Track 1</button>
<button on:click={() => setupTrack(2)}>Track 2</button>
<button on:click={() => setupTrack(3)}>Track 3</button>

<div id="course">

  {track}
    <div class="grass"></div>

    <div class="border" id="border-top"></div>
    <div class="border" id="border-right"></div>
    <div class="border" id="border-bottom"></div>
    <div class="border" id="border-left"></div>

    {#if track === 1}

      <div class="ball" id="ball1"></div>
      <div class="goal" id="goal1"></div>

    {:else if track === 2}

      <div class="obstacle" id="obstacle-2-1"></div>
      <div class="obstacle" id="obstacle-2-2"></div>
      <div class="obstacle" id="obstacle-2-3"></div>
      <div class="obstacle" id="obstacle-2-4"></div>
    
      <div class="ball" id="ball2"></div>
      <div class="goal" id="goal2"></div>

    {:else if track === 3}
      
      <div class="obstacle" id="obstacle-3-1"></div>
      <div class="obstacle" id="obstacle-3-2"></div>
      <div class="obstacle" id="obstacle-3-3"></div>
      
      <div class="water" id="water-3-1"></div>
      <div class="water" id="water-3-2"></div>
      <div class="water" id="water-3-3"></div>

      <div class="ball" id="ball3"></div>
      <div class="goal" id="goal3"></div>

    {/if}
</div>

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

.water {
  background-color: #5ACEEE;
  border-radius: 30px;
}

.obstacle {
  background-color: #735845;
}

.ball {
  width: 20px;
  height: 20px;
  background-color: #FFFFFF;
  border-radius: 50%;
  z-index: 4!important;
}

.goal {
  width: 50px;
  height: 50px;
  background-color: #2C2C2C;
  border-radius: 50%;
  z-index: 3!important;
}

/* Styles for track 1 */

#ball1 {
  top: 300px;
  left: 100px;
}
#goal1 {
  top: 280px;
  left: 850px;
}

/* Styles for track 2 */

#ball2 {
  top: 300px;
  left: 100px;
}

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

#ball3 {
  top: 60px;
  left: 60px;
}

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