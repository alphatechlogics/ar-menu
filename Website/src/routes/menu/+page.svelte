<script lang="ts">
    export let data;
</script>

<menu>
    {#each data.entries as entry}
        <a href={entry.url}>{entry.name}</a>
    {/each}
</menu>

<style>
    menu {
        padding: 10px;
        border-radius: 40px;
        border: 1px solid rgba(0, 0, 0, 0.1);
    }
    menu a {
        margin: 4px 10px;
        text-decoration: none;
    }
</style>
