<script>
  import TextPage from "../../components/textPage.svelte";
  import { effectiveDate, postedDate } from "../../privacyNotice.js";
</script>

<TextPage
  title="Our Privacy Policy is changing"
  subtitle="Posted {postedDate}"
>
  <p>
    On {effectiveDate}, the Flair: Sticker Design Maker app will get its own,
    shorter Privacy Policy. Until then, our
    <a href="/terms#privacyPolicy">current policy</a> applies. It will still cover
    this website and our other apps after that date.
  </p>

  <h2>What’s changing for Flair</h2>
  <ul>
    <li>
      It names the companies that help us run the app: Google, for Firebase and
      Google Analytics, and Apple, Google or Facebook if you sign in with them.
    </li>
    <li>
      It lists what the app collects: account details, how the app is used and
      how well it performs.
    </li>
    <li>It explains what stays on your device.</li>
    <li>
      It sets 13 as the minimum age for an account, which matches our Terms of
      Use.
    </li>
    <li>It explains how to ask for a copy of your information or delete it.</li>
    <li>
      It leaves out general wording that doesn’t apply to the app, such as job
      applications and domain names.
    </li>
  </ul>

  <h2>Questions</h2>
  <p>
    Email <a href="mailto:privacy@12triangles.com">privacy@12triangles.com</a>.
  </p>
</TextPage>
