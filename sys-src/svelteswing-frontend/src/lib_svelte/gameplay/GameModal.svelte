<script>
    import { getContext } from "svelte";
    import Chat from "../ui/Chat.svelte";
    import Course from "./Course.svelte";

    // added this to supress error message in HomeScreenManager
    let { options, selectedLobbyId } = $props()

</script>

<div class="game-modal">
  <!-- <Chat selectedLobbyId={3} />  -->
  <Course/>
</div>

<style>
    .game-modal {
        margin-top: 110px;
    }

</style>