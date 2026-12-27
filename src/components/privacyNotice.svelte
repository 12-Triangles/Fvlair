<script>
  import { effectiveDate, isPending } from "../privacyNotice.js";
</script>

{#if isPending()}
  <div class="notice">
    Flair’s Privacy Policy is changing on {effectiveDate}.
    <a href="/privacy-notice">See what’s changing</a>
  </div>
{/if}

<style>
  .notice {
    max-width: 640px;
    margin: 24px auto;
    padding: 16px 24px;
    border: 1px solid #ffffff66;
    border-radius: 12px;
    color: #f2f2f2;
    line-height: 1.6;
    text-align: center;
  }

  a {
    color: #f2f2f2;
    font-weight: 800;
    text-decoration: underline;
  }
</style>
