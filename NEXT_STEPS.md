# Next steps before launch

Everything below is still open from the handoff build of the 5-page site
(Start Here, About Me, Free Resources, Work With Me, Contact). Nothing here
blocks merging the branch, but all of it should be resolved before the site
goes live at ioanaorca.com.

## Content still missing (bracketed placeholders in the code)

- [ ] **Client quotes** — Start Here (×2), About Me (×1), Work With Me (×2).
      Need real quotes with permission, plus first names.
- [ ] **Other training programmes** — About Me, "My path and training" list,
      last item.
- [ ] **5-session package** — Work With Me pricing card: name and price.
- [ ] **Upcoming meetups** — Work With Me: real dates, titles, places, and a
      working "See event" link (currently `#events`, a no-op anchor).
- [ ] **The two PDF guides themselves** — "Release parental & authority
      wounds" and "Dissolve shame & guilt" don't exist as files yet. Signing
      up on Free Resources only records an email right now; nothing is
      auto-sent (see "Email automation" below).
- [ ] **LinkedIn URL** — used in the Footer (every page) and Contact page.
      Currently a placeholder (`#linkedin`, dimmed, titled "Coming soon").
- [ ] **Instagram story-reel still** — Free Resources, "On Instagram"
      section. Currently a dashed placeholder box (no matching asset existed
      to reuse).
- [ ] **Work With Me hero photo** — "you in a session setting, or hands &
      notebook detail." Currently a dashed placeholder box — the two existing
      portraits (used on Start Here and About Me) didn't fit this brief and
      were already used once each, so reusing one again felt repetitive.

## Integrations to configure

- [ ] **Formspree** — create an account and a form at formspree.io, then put
      its endpoint in `.env`'s `PUBLIC_CONTACT_FORM_URL` (currently
      `https://formspree.io/f/REPLACE_ME`). Until this is real, the Contact
      page form will show "Something went wrong" on every submit — verified
      during build.
- [ ] **Email delivery automation** — right now, every signup (newsletter +
      both PDF guides) only appends a row to the Google Sheet and emails
      Ioana via Apps Script (`scripts/apps-script/Code.gs`). Nothing emails
      the subscriber automatically — no welcome email, no PDF attachment.
      The handoff README deferred this ("the email tool is not chosen yet").
      Decide: keep fulfilling guide requests manually, or pick and wire up a
      real email tool (ConvertKit, Mailchimp, etc.).
- [ ] **Delete the test signup row** from the Google Sheet — `test@example.com`
      was submitted to the real endpoint while verifying the Free Resources
      forms during this build.

## Legal / compliance

- [ ] **Cookie consent** — not currently needed. GoatCounter analytics is
      cookieless and nothing else on the site sets a cookie, per the Privacy
      Policy's own claims (see `src/pages/privacy.astro`). Revisit if any
      future addition sets cookies (a payment processor, a video embed,
      Formspree's own session handling, etc.) — recheck Formspree's own
      cookie policy specifically once it's wired up.
- [ ] **Privacy Policy update** — once Formspree is live, it's a new data
      processor handling contact-form submissions and should get an entry
      alongside the existing Google Sheets / GoatCounter sections.
- [ ] **"Last updated" date** on the Privacy Policy — currently 17 August
      2026; bump it when the policy changes for Formspree above.

## Documentation cleanup

- [ ] `CLAUDE.md`'s "Decisions that look like bugs" section and the root
      `README.md` still describe the signup form's hard-won behaviour
      (duplicate-signup-returns-success, the grid/invisible trick, focus
      handling, the `text/plain` body) as belonging to "the coming-soon
      page." That page is gone — the behaviour now lives in the shared
      `src/components/SignupForm.astro`. Worth a pass to update the
      references so future work isn't looking for a page that no longer
      exists.
- [ ] `scripts/apps-script/README.md` and the docstring at the top of
      `Code.gs` also say "backs the coming-soon page's email form" — same
      update.

## Worth checking before going live

- [ ] **Mobile widths** — every page was reviewed at desktop width during
      this build (nav wrap, card stacking, etc. were designed to collapse,
      but not visually verified on a phone-sized viewport).
- [ ] **`public/og.jpg`** — confirm it still represents the real site now
      that the coming-soon page is gone.
- [ ] **Favicon / per-page metadata** — quick pass to confirm titles and
      descriptions read well when shared as links.
