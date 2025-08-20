<script lang="ts">
    import { base } from "$app/paths";
    import { page } from "$app/stores";
    import NeedleEngine from "../../components/NeedleEngine.svelte";

    $: src = $page.data.sceneFile;
    $: isDetailPage = $page.params.slug !== undefined;
</script>

<div class="layout-container" class:detail-page={isDetailPage}>
    <slot>
        {#if src && isDetailPage}
            <div class="model-container">
                <NeedleEngine background-image="transparent" src="{base}/{src}" />
            </div>
        {:else if src}
            <NeedleEngine background-image="transparent" src="{base}/{src}" />
        {/if}
    </slot>
</div>

<style>
    .layout-container {
        position: relative;
    }
</style>
