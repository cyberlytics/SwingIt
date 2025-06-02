
<script>
    import InputComponent from "./InputComponent.svelte";
    import { getContext } from "svelte";
    import { apiRequest } from "../requests"

    let { onSuccess, userData = $bindable() } = $props()

    const host = getContext("HOST")
    const endpoints = getContext("ENDPOINTS")

    let userInput = $state({
        username: "",
        password: "",
    })
    let repeatedPassword = $state("") // only needed for check with password

    // toggle for login/registration
    let isLogin = $state(true); 

    // toggle for submit button
    let isSubmitEnabled = $state(false)

    // this effect is called every time the data inside changes
    // if the user makes a input this revalidates the input to toggle the submit button
    $effect(() => {
        if (userInput.username == "")   {
            isSubmitEnabled = false
            return
        }
        if (userInput.password == "")   {
            isSubmitEnabled = false
            return
        }
        if (!isLogin && userInput.password != repeatedPassword) {
            isSubmitEnabled = false
            return
        }
        isSubmitEnabled = true
    })

    async function loginUser() {
        isSubmitEnabled = false
        try {
            const data = await apiRequest(host + endpoints.login, {
                method: "POST",
                body: JSON.stringify({
                    "username": userInput.username,
                    "password": userInput.password, 
                })
            })
            userData.username = userInput.username
            userData.token = data.token        
            console.log(data)
            onSuccess()
        }
        catch(error) {
            console.log(error)
        }
        isSubmitEnabled = true
        onSuccess()
    }

    async function registerUser() {
        isSubmitEnabled = false
        try {
            const data = await apiRequest(host + endpoints.registration, {
                method: "POST",
                body: JSON.stringify({
                    "username": userInput.username,
                    "password": userInput.password, 
                })
            })
            console.log(data)

            // logs the user in on sucessfull registration
            loginUser()
        }
        catch(error) {
           console.log(error) 
        }
        isSubmitEnabled = true
    }

    function clearInput() {
        userInput.username = ""
        userInput.password = ""
        repeatedPassword = ""
    }

</script>


<div class="container">
    <!-- decides what form to show -->
    {#if isLogin}

    <div>
        <form>
            <InputComponent bind:userInput={userInput.username} title="Username" type="text"/>
            <InputComponent bind:userInput={userInput.password} title="Password" type="password"/>
        </form>
            <button 
                class="submit-button" 
                disabled={!isSubmitEnabled}
                onclick={async () => {
                    await loginUser()
                }}>
                Sign in 
            </button>     
        
        <div class="switch-form-text">
            Don't have a Account? <button class="switch-form-button" onclick="{() => { isLogin = false; clearInput() }}">Sign up</button> 
        </div>
    </div>

    {:else}

    <div>
        <form>
            <InputComponent bind:userInput={userInput.username} title="Username" type="text"/>
            <InputComponent bind:userInput={repeatedPassword} title="Password" type="password"/>
            <InputComponent bind:userInput={userInput.password} title="Repeat Password" type="password"/>
        </form>

            <button 
                class="submit-button" 
                disabled={!isSubmitEnabled}
                onclick={async () => {
                    await registerUser()
                }}>
                Sign up
            </button>     
        <div class="switch-form-text">
            Already have a Account? <button class="switch-form-button" onclick="{() => { isLogin = true; clearInput() }}">Sign in</button> 
        </div>
    </div>

    {/if}
</div>


<style>
    .container {
        background-color: rgb(255, 255, 255);
        padding: 3rem;
        border-radius: 8px;
        width: 300px;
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
</style>