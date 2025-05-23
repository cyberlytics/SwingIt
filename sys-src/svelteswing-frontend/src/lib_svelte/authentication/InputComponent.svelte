<script>

let { title, type, userInput = $bindable() } = $props()


</script>


<div class="form-group">
    <label for="TextInput">{title}</label>
    <input bind:value={userInput} type="{type}" name="TextInput">
</div>


<style>
    .form-group {
        margin: 1rem;
    }
    .form-group label {
        display: block;
        text-align: left;
    }
    .form-group input {
        width: 100%;
        padding: 0.5rem;
        border-radius: 8px;
        font-size: 1rem;
    }
    .form-group input:focus {
        outline: none;
    }

</style>