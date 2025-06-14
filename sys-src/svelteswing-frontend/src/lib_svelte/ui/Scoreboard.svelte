<script>
    let { players, tracks } = $props();
    
</script>

<div class="scoreboard-container">
    <h2>Scoreboard</h2>
    <table>
        <thead>
            <tr>
                <th></th>
                {#each tracks as trackName}
                    <th>{trackName}</th>
                {/each}
                <th>Total</th>
            </tr>
        </thead>
        <tbody>
            {#each players as player}
                <tr>
                    <td>{player.name}</td>
                    {#each tracks as trackName}
                        <td>
                            {player.scores[trackName] !== null ? player.scores[trackName] : ''}
                        </td>
                    {/each}
                    <td>{player.total}</td>
                </tr>
            {/each}
        </tbody>
    </table>
</div>

<style>
    .scoreboard-container {
        font-family: sans-serif;
        font-size: small;
        margin: 15px;
    }

    .scoreboard-container h2 {
        text-align: center;
        margin-bottom: 5px;
    }

    .scoreboard-container table {
        width: 100%;
        border-collapse: collapse;
    }

    .scoreboard-container th,
    .scoreboard-container td {
        border: 1px solid black;
        padding: 8px;
        text-align: left;
    }

    .scoreboard-container th {
        background-color: #f2f2f2;
        font-weight: bold;
    }
</style>