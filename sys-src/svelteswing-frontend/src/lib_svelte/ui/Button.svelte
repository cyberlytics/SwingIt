<script>
    let { 
        variant = 'primary', 
        size = 'medium',    
        width = 'small',       
        disabled = false,
        handleClick,
        children 
    } = $props();
</script>

<button 
    class="button {variant} size-{size} width-{width}"
    {disabled}
    onclick={handleClick}
>
    {@render children()}
</button>

<style>
    .button {
        border: none;
        border-radius: 5px;
        cursor: pointer;
        transition: background-color 0.2s;
        color: #333;
        z-index: 2;
    }

    .size-small {
        padding: 0.5rem 1rem;
        font-size: 0.875rem;
    }

    .size-medium {
        padding: 0.75rem 1.5rem;
        font-size: 1rem;
    }

    .size-large {
        padding: 1rem 2rem;
        font-size: 1.125rem;
    }

    .width-small {
        width: 120px; 
    }

    .width-medium {
        width: 180px;  
    }

    .width-large {
        width: 240px;  
    }

    .primary {
        background-color: #f3b079;
    }

    .secondary {
        background-color: #d4bdaf;
    }

    .button:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }

    .primary:hover:not(:disabled) {
        background-color: #d6c9bd;
    }

    .secondary:hover:not(:disabled) {
        background-color: #dd946a;
    }
</style>