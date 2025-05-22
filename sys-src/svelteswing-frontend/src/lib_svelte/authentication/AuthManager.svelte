
<script>
import InputComponent from "./InputComponent.svelte";

const URL = 'http://localhost:8080'
const headers = {
    'Content-Type': 'application/json'
}

// if true login widget is shown else the register widget
let isLogin = $state(true);

let userData = $state({
    username: "",
    password: ""
})

// is set it to the promise coming from the async functions
// this way I can disable the buttons while awaiting the reponse from the server
let promise = $state()


async function loginUser() {
    await fetch(URL + '/login', {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(userData)
    })
    .then((resp) => {
        console.log(resp.statusText)
    }).catch((error) => {
        console.log(error)
    })
}

async function registerUser() {
    await fetch(URL + '/register', {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(userData)
    })
    .then((resp) => {
        console.log(resp.statusText)
    }).catch((error) => {
        console.log(error)
    })
}

function clearInput() {
    userData.username = ''
    userData.password = ''
}

</script>


<div>
    <!-- decides what form to show -->
    {#if isLogin}

    <div>
        <form>
            <InputComponent bind:userInput={userData.username} title="Username" type="text"/>
            <InputComponent bind:userInput={userData.password} title="Password" type="password"/>
        </form>
        {#await promise}
            <!-- this is shown if the promise is awaited -->
            <button disabled class="submit-button">Sign in</button>
        {:then} 
            <!-- then this is shown -->
            <button class="submit-button" onclick={() => { promise = loginUser() }}>Sign in</button>
        {/await}
    
        <div class="switch-form-text">
            Don't have a Account? <button class="switch-form-button" onclick="{() => { isLogin = false; clearInput() }}">Sign up</button> 
        </div>
    </div>

    {:else}

    <div>
        <form>
            <InputComponent bind:userInput={userData.username} title="Username" type="text"/>
            <InputComponent title="Password" type="password"/>
            <InputComponent bind:userInput={userData.password} title="Repeat Password" type="password"/>
        </form>
        {#await promise}
            <button disabled class="submit-button">Sign up</button>
        {:then} 
            <button class="submit-button" onclick={() => { promise = registerUser() }}>Sign up</button>
        {/await}
        <div class="switch-form-text">
            Already have a Account? <button class="switch-form-button" onclick="{() => { isLogin = true; clearInput() }}">Sign in</button> 
        </div>
    </div>

    {/if}
</div>


<style>
    .submit-button {
        color: aliceblue;
        border-radius: 8px;
        border: 1px solid transparent;
        padding: 0.6em 1.2em;
        font-size: 1em;
        font-weight: 500;
        background-color: #363636;
        cursor: pointer;
        transition: border-color 0.25s;
        margin-bottom: 1rem;
    }
    .submit-button:hover {
        background-color: black;
    }
    .submit-button:focus,
    .submit-button:focus-visible {
      outline: 4px auto -webkit-focus-ring-color;
    }
    .submit-button:disabled {
        color: rgb(228, 228, 228);
        background-color: rgb(158, 158, 158);
    }

    .switch-form-text {
        color: rgb(153, 153, 153);
    }
    .switch-form-button {
        color: blue;
        background: none;
        border: none;
    }
    .switch-form-button:hover {
        cursor: pointer;
        text-decoration: underline;
    }
</style>