<script>

let { title, type, userInput = $bindable() } = $props()

const inputId = title
        ? `input-${title.toLowerCase().replace(/\s/g, '-')}-${Math.random().toString(36).substring(2, 5)}`
        : `input-${Math.random().toString(36).substring(2, 9)}`;


</script>


<div class="form-group">
    <label for="{inputId}">{title}</label>
    <input bind:value={userInput} type="{type}" id="{inputId}" name="TextInput">
</div>


<style>
    .form-group {
        margin: 1rem;
    }
    .form-group label {
        display: block;
        text-align: left;
        color: white;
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