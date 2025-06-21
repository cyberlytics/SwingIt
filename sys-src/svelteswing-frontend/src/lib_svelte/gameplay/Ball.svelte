<script>
    import { onMount, getContext } from "svelte";
    import { OBSTACLES } from "./EnvironmentData";
    import { SURFACES } from "./EnvironmentData";
    import { addTopicListener } from "../stores/websocket";
    import { apiRequest } from "../services/requests";

    // -----------------------------------
    // BALL SETUP
    let { startX, startY, playable, playerName, playerId, lobbyId, players} = $props()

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

    let backendData = getContext("BACKEND_DATA")
    let userData = getContext("USER_DATA");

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


        // siehe zuerst receiveBallMovement() fuer erklaerung

        // temp fix for two player
        // dadurch wird nur ein listener erzeught (immer der richtige, weil es nur 2 spieler sind)
        //if (playerId != userData.id){
            // for(let i = 0; i < players.length; i++) {
            //     if( players[i].id === userData.id) continue; // skip own player
            //     receiveBallMovement(players[i].id);
            // }
            //receiveBallMovement(); // listen for ball movement updates
        //}

        if(!playable){
            receiveBallMovement(playerId); // listen for ball movement updates
        }

        // bei 3 oder mehr spielern wird hier ja dann auch wider 2 mal ein listener erzeugt
        // playerId/Name ist dann bei beiden wieder der von dem spieler mit der hoechsten ID (letzter initialisierte)


        if (playerId != userData.id){
        }
        return () => {
            document.removeEventListener("mouseup", onMouseUp);
            document.removeEventListener("mousedown", onMouseDown);
        }

    })

	function onMouseDown(e) {
        if (!gameContext.isGameActive) return; // prevent interaction when game is not active
        if (!playable) return; // prevent interaction when ball is not playable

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

        // send ball movement to server
        sendBallMovement();
	}

    // This function can be used to send the ball movement to the server
    async function sendBallMovement() {
        await apiRequest(backendData.host + backendData.endpoints.ballMoved, {
            method: 'POST',
            body: JSON.stringify({
                velocityX: ballData.velocityX,
                velocityY: ballData.velocityY,
            }),
            headers: {
                "Authorization": `Bearer ${userData.token}`
            }
        });
    }

    function receiveBallMovement(playerIdOut) {


        // jeder ball der erscheint fuehrt dies funktion onMount aus
        // bei zwei spielern hier also 2 mal
        // es werden also zwei listener gesetupt
        // 
        // bei setup passen alle daten 
        console.log(`Setup Ball for Player: ${playerIdOut}(${playerName}) Status: ${playable}`)

        const test = playable ? 'playable' : 'unplayable';

        console.log('NUE Listening for ball movements on topic:', `ballMoved-${lobbyId}-${playerIdOut}`);
        addTopicListener(`ballMoved-${lobbyId}-${playerIdOut}`, (data) => {

            // userData.id = "Deine ID"
            // playerId= "Id vom besiter DIESES balls"
            // data.userId = "Id der das signal verschickt hat"


            console.log(`######################################`)
            console.log(`DIESER Ball von Spieler ${playerIdOut}(${playerName}) Status: ${playable} sollte sich nun bewegen`)
            // Hier sieht man, dass die Zuordnung nicht immer stimmt.
            // Ich weis genau warum, aber "playerId/playerName" sind immer die Daten von dem Spieler MIT DER HOECHSTEN ID
            // also der Ball, der als letztes initialisiert wird


            // siehe temp fix oben


            var check1 = data.userId === userData.id;
            var check2 = data.userId === playerIdOut;

            console.log(`Versender: ${data.userId} === ICH: ${userData.id}`)
            console.log(`Versender: ${data.userId} === Besizer des Balls: ${playerIdOut}(${playerName})`)


            console.log('check1:', check1);
            console.log('check2:', check2);

            console.log('Received data:', data);

            // check if the data belongs to this ball
            if( data.userId === userData.id ) return; // ignore own ball movements
            if( data.userId !== playerIdOut ) return; // ignore ball movements of other players

            console.log('Received ball movement:', data);

            // update ball data with received data
            ballData.velocityX = data.velocityX;
		    ballData.velocityY = data.velocityY;

            move(); // start moving the ball with the new velocity
        });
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
    class="ball {playable ? 'playable' : 'unplayable'}" 
     style="
        height: {ballData.size}px;
        width: {ballData.size}px;">
        {#if !playable}
            <div class="ball-nametag">{playerName}</div>
        {/if}
</div>

<style>
.ball {
  border-radius: 50%;
  position: absolute;
}

.ball.playable {
    cursor: pointer;
    background-color: #FFFFFF;
    z-index: 6!important;
}

.ball.playable:hover {
    background-color: #F0F0F0;
}

.ball.unplayable {
    cursor: not-allowed!important; /* Shows that ball ist not clickable */
    pointer-events: none!important; /* Prevents interaction */
    background-color: #858585;
    z-index: 4!important;
}

.ball-nametag {
    position: absolute;
    left: 30px;
    color: #000000;
    font-size: 12px;
    pointer-events: none;  /* Prevents mouse events on the nametag */
    width: 200px;
    text-align: left;
    user-select: none; /* Prevents text selection */
}

</style>