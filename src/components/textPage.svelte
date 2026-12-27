<script>
  // Layout for plain text pages such as Support
  export let title;
  export let subtitle = "";
</script>

<svelte:head>
  <title>{title} | Flair</title>
</svelte:head>

<article>
  <h1>{title}</h1>
  {#if subtitle}
    <p class="subtitle">{subtitle}</p>
  {/if}
  <slot />
</article>

<style>
  article {
    width: 100%;
    max-width: 740px;
    margin: 96px auto 64px;
    padding: 0 16px;
    box-sizing: border-box;
    color: #f2f2f2;
    line-height: 1.8;
    text-align: left;
  }

  h1 {
    font-size: 40px;
    line-height: 1.2;
    margin: 0 0 8px;
  }

  .subtitle {
    margin: 0 0 32px;
    color: #d9c7e3;
  }

  article :global(h2) {
    font-size: 24px;
    line-height: 1.3;
    margin: 40px 0 8px;
  }

  article :global(li) {
    margin-bottom: 8px;
  }

  article :global(a) {
    color: #f2f2f2;
    font-weight: 800;
    text-decoration: underline;
  }
</style>
