
<script>
    import InputComponent from "./InputComponent.svelte";

    const LoginEndpoint = 'http://localhost:3000/loginUser'
    const RegistrationEndpoint = 'http://localhost:3000/registerUser'

    const headers = {
        'Content-Type': 'application/json'
    }

    let userData = $state({
        username: "",
        password: "",
    })
    let repeatedPassword = $state("") // only needed for check with password

    // toggle for login/registration
    let isLogin = $state(true); 

    // toggle for submit button
    let allFieldsValid = $state(false)

    // this effect is called every time the data inside changes
    // if the user makes a input this revalidates the input to toggle the submit button
    $effect(() => {
        if (userData.username == "")   {
            allFieldsValid = false
            return
        }
        if (userData.password == "")   {
            allFieldsValid = false
            return
        }
        if (!isLogin && userData.password != repeatedPassword) {
            allFieldsValid = false
            return
        }
        allFieldsValid = true
    })

    // the varaible is set to the promise coming from the async functions
    // this way I can disable the buttons while awaiting the reponse from the server
    let promise = $state()

    async function loginUser() {
        await fetch(LoginEndpoint , {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(userData)
        })
        .then((resp) => {
            console.log(resp.status, resp.json())
        }).catch((error) => {
            console.log(error)
        })
    }

    async function registerUser() {
        await fetch(RegistrationEndpoint, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(userData)
        })
        .then((resp) => {
            console.log(resp.status, resp.json())
        }).catch((error) => {
            console.log(error)
        })
    }

    function clearInput() {
        userData.username = ''
        userData.password = ''
        repeatedPassword = ''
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
        {#if allFieldsValid}
            {#await promise}
                <!-- disables the button while awaiting the response -->
                <button disabled class="submit-button">Sign in</button>
            {:then} 
                <button class="submit-button" onclick={() => { promise = loginUser() }}>Sign in</button>
            {/await}
        {:else}
            <button disabled class="submit-button">Sign in</button>
        {/if}
    
        <div class="switch-form-text">
            Don't have a Account? <button class="switch-form-button" onclick="{() => { isLogin = false; clearInput() }}">Sign up</button> 
        </div>
    </div>

    {:else}

    <div>
        <form>
            <InputComponent bind:userInput={userData.username} title="Username" type="text"/>
            <InputComponent bind:userInput={repeatedPassword} title="Password" type="password"/>
            <InputComponent bind:userInput={userData.password} title="Repeat Password" type="password"/>
        </form>
        {#if allFieldsValid}
            {#await promise}
                <!-- disables the button while awaiting the response -->
                <button disabled class="submit-button">Sign up</button>
            {:then} 
                <button class="submit-button" onclick={() => { promise = registerUser() }}>Sign up</button>
            {/await}
        {:else}
            <button disabled class="submit-button">Sign up</button>
        {/if}        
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
        cursor: default;
    }

    .switch-form-text {
        color: rgb(112, 112, 112);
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