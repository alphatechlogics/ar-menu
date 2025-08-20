<script lang="ts">
    import { base } from "$app/paths";
    import { page } from "$app/stores";
    import NeedleEngine from "../../components/NeedleEngine.svelte";


    $: src = $page.data.sceneFile;
</script>

{#if src}
    <NeedleEngine src="{base}/{src}" />
{/if}
<slot />
