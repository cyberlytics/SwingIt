<script>
    import { onMount } from "svelte";

    // -----------------------------------
    // BALL SETUP

    // has to be the same
    const WIDTH=20
    const HEIGHT=20

    // start position is given by parent
    let { startX, startY } = $props()



    // -----------------------------------
    // HELPER
    let clickedX, clickedY
	let velocityX = 0, velocityY = 0;
	let animationFrame;
    let lastColl


    onMount(() => {
		document.addEventListener("mouseup", onMouseUp);
    })

	function setupTrack(newTrack) {
        //changes track and sets up EventListeners for the new golfball
        cancelAnimationFrame(animationFrame);

	}

	function onMouseDown(e) {
        //saves origin of cursor when the ball was clicked on
		clickedX = e.clientX;
		clickedY = e.clientY;
	}

	function onMouseUp(e) {
        //gets difference between origin and current cursor
		const dx = e.clientX - clickedX;
		const dy = e.clientY - clickedY;

		//turn direction around and multiply with constant golfball speed multiplier
		velocityX = -dx * 0.1;
		velocityY = -dy * 0.1;

		moveBall();
	}

	function moveBall() {
    //transfers relative coordinates of the golfball to the animation handler

        let ball = document.getElementById("ball")
		if (!ball) return;

		let rect = ball.getBoundingClientRect();
		let parentRect = document.getElementById("course").getBoundingClientRect();
		let x = rect.left - parentRect.left;
		let y = rect.top - parentRect.top;

		animationFrame = requestAnimationFrame(() => updatePosition(x, y));
	}

    function getIntersectingElementsWith(targetSelector, watchSelector) {
        const target = document.querySelector(targetSelector);
        const elements = document.querySelectorAll(watchSelector);
        const targetRect = target.getBoundingClientRect();

        return Array.from(elements).filter(el => {
            const rect = el.getBoundingClientRect();
            return !(
                rect.right < targetRect.left ||
                rect.left > targetRect.right ||
                rect.bottom < targetRect.top ||
                rect.top > targetRect.bottom
            );
        });
    }




  function updatePosition(x, y) {
		//update position
		x += velocityX;
		y += velocityY;

		//friction
		velocityX *= 0.98;
		velocityY *= 0.98;

        checkForCollision(x,y)


        //if velocity is still quite high, call the animation handler again
		if (Math.abs(velocityX) > 0.5 || Math.abs(velocityY) > 0.5) {
			animationFrame = requestAnimationFrame(() => updatePosition(x, y));
		}
	}

    function checkForCollision(x,y){

		//collision with borders
		if (x <= 20|| x >= 980 - WIDTH) velocityX *= -0.8;
		if (y <= 20|| y >= 580 - HEIGHT) velocityY *= -0.8;


        // collistion with obstacles
        const coll = getIntersectingElementsWith('#ball', '.obstacle');
        if (coll.length > 0){
            if (coll[0] != lastColl){
                console.log(coll[0].clientWidth, coll[0].clientHeight,coll[0].offsetLeft,coll[0].offsetTop )

                // left to right
		        if (x + WIDTH >=  coll[0].offsetLeft) velocityX *= -0.8;
                //right to left
                else if (x <= coll[0].offsetLeft + coll[0].clientWidth) velocityX *= -0.8;

                //top to bottom
                if (y + HEIGHT >=  coll[0].offsetTop) velocityY *= -0.8;
                // bottom to top
		        else if (y <= coll[0].offsetTop + coll[0].clientHeight) velocityY *= -0.8;

                // saving the last collision element prevents the ball clipping in the wall
                lastColl = coll[0]
            }
        }




		//ball mustn´t leave course
		startX = Math.max(20, Math.min(980 - WIDTH, x));
		startY = Math.max(20, Math.min(580 - HEIGHT, y));
    }


</script>

<!-- cant fix this error; div should not have a onmousedown event handler -->
<div id="ball" 
     style="
        top: {startY}px; 
        left: {startX}px;
        height: {HEIGHT}px;
        width: {WIDTH}px;"
     onmousedown="{onMouseDown}"></div>
<style>

#ball {
  background-color: #FFFFFF;
  border-radius: 50%;
  position: absolute;
  z-index: 4!important;
}

</style>