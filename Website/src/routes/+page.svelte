<script>
    import NeedleEngine from "../components/NeedleEngine.svelte";
</script>

<div class="cols">
</div>

<style>
    .cols {
        display: flex;
        flex-flow: row;
        justify-content: center;
        flex: 1 1 auto;
    }
    .intro {
        max-width: 500px;
        margin: 2em;
    }
    @media (max-width: 1100px) {
        .cols {
            flex-flow: column;
        }
        .intro {
            margin: 1em;
        }
    }
</style>
