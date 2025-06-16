<script>
    import { onMount, getContext } from "svelte";
    import { OBSTACLES } from "./EnvironmentData";
    import { SURFACES } from "./EnvironmentData";

    // -----------------------------------
    // BALL SETUP
    let { startX, startY } = $props()

    let ball
    let ballData = {
        obj: null,
        posX: 0,
        posY: 0,
	    velocityX: 0,
        velocityY:0,
        size: 20
    }

    let hasClickedBall = false;

    const showGoalPopup = getContext('showGoalPopup');
    const gameContext = getContext('gameContext');

    // -----------------------------------
    // HELPER
    let clickedX, clickedY
    let isMovingToGoal = false;

    onMount(() => {
        // setup ball data
        ballData.obj = ball
        ballData.posX = startX
        ballData.posY = startY

        // set start position
        ballData.obj.style.transform = `translate(${ballData.posX}px, ${ballData.posY}px)`

		document.addEventListener("mouseup", onMouseUp);
        document.addEventListener("mousedown", onMouseDown);

        return () => {
            document.removeEventListener("mouseup", onMouseUp);
            document.removeEventListener("mousedown", onMouseDown);
        }
    })

	function onMouseDown(e) {
        if (!gameContext.isGameActive) return; // prevent interaction when game is not active

        const rect = ball.getBoundingClientRect();
        const ballWasClicked = (
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom
        );

        if (ballWasClicked){
            //saves origin of cursor when the ball was clicked on
            clickedX = e.clientX;
            clickedY = e.clientY;
            hasClickedBall = true;
        }
        else{
            hasClickedBall = false;
        }
	}

	function onMouseUp(e) {
        if (!gameContext.isGameActive) return; // prevent interaction when game is not active
        if (isMovingToGoal) return;
        if (!hasClickedBall) return;
        
		const dx = e.clientX - clickedX;
		const dy = e.clientY - clickedY;

		//turn direction around and multiply with constant golfball speed multiplier
		ballData.velocityX = -dx * 0.1;
		ballData.velocityY = -dy * 0.1;

        gameContext.strokeCount += 1;
        hasClickedBall = false;
		move();
	}

	function move() {
        if (!gameContext.isGameActive && !isMovingToGoal) { 
            ballData.velocityX = 0;
            ballData.velocityY = 0;
            return;
        }

        if (isMovingToGoal) {
            animateToGoal();
            return;
        }

        updatePosition()

        // check for collisions with obstacles
        OBSTACLES.forEach(element => {
            checkForCollision(element)  
        });

        // check for surfaces
        SURFACES.forEach(element => {
            checkForSurface(element)  
        });

        //check for goal
        if (checkForGoal()) {
            isMovingToGoal = true; 
            animateToGoal(); 
            return; 
        }

        // makes the ball stop earlier
        // gives a more natural flow
		if (Math.abs(ballData.velocityX) > 0.4 || Math.abs(ballData.velocityY) > 0.4) {
		    requestAnimationFrame(move);
		}
        else {
            ballData.velocityX = 0;
            ballData.velocityY = 0;
        }
	}


    function updatePosition() {
		//update position
        // wow I love not statically typed languages
		ballData.posX = Number(ballData.posX) + ballData.velocityX;
		ballData.posY = Number(ballData.posY) + ballData.velocityY;

        ballData.obj.style.transform = `translate(${ballData.posX}px, ${ballData.posY}px)`
	}

    function checkForCollision(target){

        // collistion with objects
        const ballRect = ballData.obj.getBoundingClientRect()


        const collRect = getIntersectingElementWith(target.identifier);
        if (collRect != null) {
            console.log(`On ${target.identifier}`)

            // this is the distance between sides that will be the smallest if the ball is colliding with the obstacle
            const b_collision = collRect.bottom - ballRect.top 
            const t_collision = ballRect.bottom - collRect.top
            const l_collision = ballRect.right - collRect.left 
            const r_collision = collRect.right - ballRect.left 


            if (t_collision < b_collision && t_collision < l_collision && t_collision < r_collision ) {                           
                //top collision
                ballData.velocityY *= -1 * Number(target.bounciness)
            }
            if (b_collision < t_collision && b_collision < l_collision && b_collision < r_collision) {
                //bottom collision
                ballData.velocityY *= -1 * Number(target.bounciness)
            }
            if (l_collision < r_collision && l_collision < t_collision && l_collision < b_collision) {
                //Left collision
                ballData.velocityX *= -1 * Number(target.bounciness)
            }
            if (r_collision < l_collision && r_collision < t_collision && r_collision < b_collision ) {
                //Right collision
                ballData.velocityX *= -1 * Number(target.bounciness)
            }

            // move the ball slightliy away to avoid clipping in the wall
            ballData.posX += ballData.velocityX
            ballData.posY += ballData.velocityY
        }
    }

    function checkForSurface(target){
        // collistion with objects
        const ballRect = ballData.obj.getBoundingClientRect()

        const collRect = getIntersectingElementWith(target.identifier);
        if (collRect != null) {
            console.log(`On ${target.identifier}: ${ballData.velocityX}`)
            ballData.velocityX *= Number(target.friction)
            ballData.velocityY *= Number(target.friction)
        }
    }

    function checkForGoal() {
        const currentGoal = document.querySelector(".goal");
        if (currentGoal) {
            const goalRect = currentGoal.getBoundingClientRect();
            const ballRect = ballData.obj.getBoundingClientRect();

            const overlap = !(
                goalRect.right < ballRect.left ||
                goalRect.left > ballRect.right ||
                goalRect.bottom < ballRect.top ||
                goalRect.top > ballRect.bottom
            );
            return overlap;
        }
        return false;
    }

    // animate the ball to the center of the goal
    function animateToGoal() {
        const currentGoal = document.querySelector(".goal");
        if (!currentGoal) return;

        const goalRect = currentGoal.getBoundingClientRect();
        const courseRect = document.getElementById('course').getBoundingClientRect();

        const goalCenterX = (goalRect.left + goalRect.right) / 2 - courseRect.left;
        const goalCenterY = (goalRect.top + goalRect.bottom) / 2 - courseRect.top;

        const ballCenterX = ballData.posX + ballData.size / 2;
        const ballCenterY = ballData.posY + ballData.size / 2;

        const distanceX = goalCenterX - ballCenterX;
        const distanceY = goalCenterY - ballCenterY;

        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

        const baseRollSpeed = 5;
        const currentRollSpeed = Math.max(1, Math.min(baseRollSpeed, distance / 2)); 

        if (distance > 2) {
            const normalizedDx = distanceX / distance;
            const normalizedDy = distanceY / distance;

            ballData.posX += normalizedDx * currentRollSpeed; 
            ballData.posY += normalizedDy * currentRollSpeed; 

            ballData.obj.style.transform = `translate(${ballData.posX}px, ${ballData.posY}px)`

            requestAnimationFrame(animateToGoal);
        } else {
            ballData.posX = goalCenterX - ballData.size / 2;
            ballData.posY = goalCenterY - ballData.size / 2;
            ballData.obj.style.transform = `translate(${ballData.posX}px, ${ballData.posY}px)`

            ballData.velocityX = 0;
            ballData.velocityY = 0;
            isMovingToGoal = false;
            showGoalPopup(gameContext.strokeCount); // show goal popup with stroke count
        }
    }

    // check for intersections between elements of the given class
    function getIntersectingElementWith(target) {
        const targetElements = document.querySelectorAll(target);
        const targetRect = ballData.obj.getBoundingClientRect();

        for (let i = 0; i < targetElements.length; i++){
            const rect = targetElements[i].getBoundingClientRect();
            const overlap = !(
                rect.right < targetRect.left ||
                rect.left > targetRect.right ||
                rect.bottom < targetRect.top ||
                rect.top > targetRect.bottom
            )
            if (overlap) {
                return rect
            }
        }
        return null
    }
</script>

<!-- cant fix this error; div should not have a onmousedown event handler -->
<div bind:this={ball}
     class="ball" 
     style="
        height: {ballData.size}px;
        width: {ballData.size}px;">
</div>

<style>
.ball {
  background-color: #FFFFFF;
  border-radius: 50%;
  position: absolute;
  z-index: 4!important;
}

</style>