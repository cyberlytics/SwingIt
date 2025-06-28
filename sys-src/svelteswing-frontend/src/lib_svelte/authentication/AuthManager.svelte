
<script>
    import InputComponent from "./InputComponent.svelte";
    import { getContext } from "svelte";
    import { apiRequest } from "../services/requests"
    import Button from "../ui/Button.svelte";

    let { onSuccess, userData = $bindable() } = $props()

    const backendData = getContext("BACKEND_DATA")

	let error = $state('')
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
            const data = await apiRequest(backendData.host + backendData.endpoints.login, {
                method: "POST",
                body: JSON.stringify({
                    "username": userInput.username,
                    "password": userInput.password, 
                })
            })
            userData.id = data.id      
            userData.username = userInput.username
            userData.token = data.token

            // save token in session storage
            sessionStorage.setItem("token", data.token);
            sessionStorage.setItem("username", userInput.username);
            sessionStorage.setItem("id", data.id);
			error = ''
            onSuccess()
        }
        catch(err) {
            console.log(err.message)
			clearPassword()
			error = err.message
        }
        isSubmitEnabled = true
    }

    async function registerUser() {
        isSubmitEnabled = false
        try {
            const data = await apiRequest(backendData.host + backendData.endpoints.registration, {
                method: "POST",
                body: JSON.stringify({
                    "username": userInput.username,
                    "password": userInput.password, 
                })
            })
            console.log(data)
			switchForm()
			error = ''
        }
        catch(err) {
            console.log(err.message) 
			clearPassword()
			error = err.message	
        }
        isSubmitEnabled = true
    }

	function clearPassword(){
        userInput.password = ""
        repeatedPassword = ""
	}
	 
    function switchForm() {
        userInput.username = ""
        userInput.password = ""
        repeatedPassword = ""
		error = ''

		if (isLogin) {
			isLogin = false
		} else {
			isLogin = true
		}
    }

</script>


<div class="container">
    <!-- decides what form to show -->
    {#if isLogin}

    <div>
		<div>{error}</div>
        <form>
            <InputComponent bind:userInput={userInput.username} title="Username" type="text" {error}/>
            <InputComponent bind:userInput={userInput.password} title="Password" type="password" {error}/>
        </form>
            <Button disabled={!isSubmitEnabled} variant="primary" size="medium" handleClick={async () => {
                    await loginUser()
                }}>
                Sign in
            </Button>
        
        <div class="switch-form-text">
            Don't have a Account? <button class="switch-form-button" onclick="{() => { switchForm() }}">Sign up</button> 
        </div>
    </div>

    {:else}

    <div>
		<div>{error}</div>
        <form>
            <InputComponent bind:userInput={userInput.username} title="Username" type="text" error={error}/>
            <InputComponent bind:userInput={repeatedPassword} title="Password" type="password" error={error}/>
            <InputComponent bind:userInput={userInput.password} title="Repeat Password" type="password" error={error}/>
        </form>
            <Button disabled={!isSubmitEnabled} variant="primary" size="medium" handleClick={async () => {
                    await registerUser()
                }}>
                Sign up
            </Button>
        <div class="switch-form-text">
            Already have a Account? <button class="switch-form-button" onclick="{() => { switchForm() }}">Sign in</button> 
        </div>
    </div>

    {/if}
</div>


<style>
    .container {
        background-color: rgb(117, 84, 58);
        padding: 3rem;
        border-radius: 8px;
        width: 300px;
    }

    .switch-form-text {
        margin-top: 0.5rem;
        color: rgb(224, 224, 224);
    }
    .switch-form-button {
        margin-top: 0.5rem;
        color: #f3b079;
        background: none;
        border: none;
    }
    .switch-form-button:hover {
        cursor: pointer;
        text-decoration: underline;
    }
</style>
