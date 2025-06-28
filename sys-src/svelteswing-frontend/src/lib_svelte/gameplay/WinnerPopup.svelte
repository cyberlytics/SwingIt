<script>
    import { onMount } from "svelte";
    import Button from "../ui/Button.svelte";
/*
    let players = $state(initialPlayers.map(playerObject => ({
        id: playerObject.id,
        name: playerObject.name,
        scores: { "Track 1": 0, "Track 2": 0, "Track 3": 0 },
        total: 0
    })));
    */
    let { options, players, lobbyId } = $props() 

    let first = $state([])
    let second = $state([])
    let third = $state([])

    onMount(async ()=>{
        await calculateWinner()
        console.log(first)
        console.log(second)
        console.log(third)
    })
    
    async function calculateWinner() {
        await sortPlayersAsc()

        //fill first
        let pFirst = players[0]
        players.forEach(p => {
            if (p.total == pFirst.total){
                first.push(" "+p.name) // " " to have better linebreaks for the namedisplay 
                players = players.filter(player => player != p);
            }
        });
		console.log(players)

        //fill second
        let pSecond = players[0]
        players.forEach(p => {
            if (p.total == pSecond.total){
                second.push(" "+p.name)
                players = players.filter(player => player != p);
            }
        });

		console.log(players)
        //fill third
        let pThird= players[0]
        players.forEach(p => {
            if (p.total == pThird.total){
                third.push(" "+p.name)
                players = players.filter(player => player != p);
            }
        });
    }

    async function sortPlayersAsc() {
        for (var i = 0; i < players.length; i++) {
            for(var j = 0 ; j < players.length - i - 1; j++){ 
                if (players[j].total > players[j + 1].total) {
                    var temp = players[j];
                    players[j] = players[j+1];
                    players[j + 1] = temp;
                }
            }
        }
    }
    
    async function handleReturnToLobby(){
        options.joinLobby(lobbyId)
    }


</script>

<div class="container">
    <div class="podium-container">
        <div class="podium">
            <div class="place second">
                <div class="label">{second}</div>
            </div>
            <div class="place first">
                <div class="label">{first}</div>
            </div>
            <div class="place third">
                <div class="label">{third}</div>
            </div>
        </div>
    </div>
    <Button handleClick={handleReturnToLobby}>
        BACK TO LOBBY
    </Button>
</div>




  <style>
    .container {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }

    .podium-container {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 80vh;
    }

    .podium {
      display: flex;
      align-items: flex-end;
      justify-content: space-evenly;
      gap: 20px;
    }

    .place {
      width: 100px;
      text-align: center;
      color: black;
      padding: 10px;
      box-sizing: border-box;
      border-radius: 10px 10px 0 0;
      z-index: 2;
    }

    .first {
      background: gold;
      height: 200px;
    }

    .second {
      background: silver;
      height: 150px;
    }

    .third {
      background: #cd7f32;
      height: 100px;
    }

    .label {
      margin-top: 10px;
      font-weight: bold;
    }
  </style>
