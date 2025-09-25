<script>
    import Header from "$lib/components/Header.svelte";
    import Footer from "$lib/components/Footer.svelte";
    import "../app.css";

    let { children } = $props();
</script>

<main class="relative grid grid-rows-auto">
    <Header />
    <div class="h-[95px]"></div>
    {@render children?.()}
    <Footer />
</main>
