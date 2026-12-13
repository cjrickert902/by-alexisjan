# by.alexisjan — open items

Pitch mockup built 2026-12-13. One page (`index.html`), served as a concept at
`https://etceterabusiness.com/concepts/by-alexisjan/`. Everything on the page
comes from her Instagram bio, her Linktree and the Avery Top page on Ravelry;
anything else is marked **placeholder** on the page or listed here.

## Sourced and used
- Name as presented: `by.alexisjan`. Owner: Alexis (first name only).
- Instagram bio: "designing wearables for everyday" / "pnw pattern designer" /
  by.alexisjan@gmail.com / "avery top pattern is out now!"
- Linktree tagline: "designing crochet patterns you actually WANT to wear!"
- Avery Top: copy, sizes (xs, s, m, l, xl, 2x, 3x, 4x, 5x), skill level, gauge,
  hook, yarn, what's included, and the **$4.50 USD** Ravelry price (the only
  dollar figure on the page).
- Partner links and code from Linktree (Hooks & Needles 20%, Thanks, I Made It
  Co. 10% with BYALEXIS10), labelled as partner / affiliate links.
- Socials: Instagram, TikTok, YouTube. Shops: Ravelry store, Etsy shop.

## Needs Alexis
- [ ] **Logo.** None found. The header and footer use a text wordmark
      (`by.alexisjan` in Fraunces). The favicon is a drawn periwinkle yarn
      ball, also a stand-in.
- [ ] **Brand / legal name and surname.** Is "by.alexisjan" the name she wants
      on the site? Is "jan" part of her name? No surname is used anywhere and
      none should be until she says so.
- [ ] **Etsy listings and prices.** Etsy blocked our fetch, so the page only
      links to the shop. Need what's listed there and whether Etsy prices match
      Ravelry.
- [ ] **Full pattern list.** The Avery Top is the only pattern we found. The
      "more patterns coming" shelf has two cards marked PLACEHOLDER
      ("next pattern — coming soon"). Need names, photos, sizes, prices and
      release dates for anything else she has or has planned.
- [ ] **About copy.** The about section uses only her bio and pattern page; a
      visible PLACEHOLDER box holds the spot for her own story (how she learned,
      when she started designing, what's next).
- [ ] **Permission for the maker / tester photos.** The "made on every body"
      gallery uses four maker versions from her official Ravelry pattern page
      (sage with lace-up trim, mustard, forest green, rainbow stripe), captioned
      "avery top, maker version" with no names. Need her OK, and ideally each
      maker's, before this goes live; also whether she wants them credited.
- [ ] **Photo of her own (with face) for the hero?** The hero is the Ravelry
      front shot, cropped at the chin like the original. About uses her
      Linktree selfie. Higher-res originals of both would help.
- [ ] **Instagram photos.** The "on my hook" strip uses six low-res stills from
      her Instagram (360x640). Fine small; originals would be sharper. Ask
      before using them on a live site.
- [ ] **Newsletter provider.** None exists. The "get notified of new releases"
      form is labelled DEMO FORM and never claims a signup: it says nothing was
      sent and offers an email link. To go live, pick a provider (or ETC's
      `send.php` once deployed) and paste the URL into `NEWSLETTER_ENDPOINT` in
      `js/main.js`.
- [ ] **Shop on-site, or link out?** The mockup links out to Ravelry and Etsy
      (no cart). Ask whether she wants that, or PDF sales on her own site.
- [ ] **Affiliate disclosure wording.** We assumed the Hooks & Needles link
      and BYALEXIS10 code pay her a commission and labelled them as partner /
      affiliate links. Confirm, and confirm both codes are still active.
- [ ] **Domain.** Unknown. `og:url`, `og:image` and the JSON-LD `url` point at
      the ETC concept preview and must change at launch.
- [ ] **Contact email.** by.alexisjan@gmail.com is on the page. Does she want a
      custom address on her own domain?
- [ ] **Location wording.** The page says "pnw" / "the pacific northwest" only,
      on purpose. No town.
- [ ] **Reviews / testimonials.** None found; there is no reviews section and
      no star rating. 36 Ravelry favorites (as of 2026-12-13) was left off.
- [ ] **Avery Top yardage and Etsy link.** The "buy" buttons go to the Ravelry
      listing; "also on etsy" goes to the shop home, not the listing.

## Before launch (ETC)
- [ ] Remove `<meta name="robots" content="noindex">` and add `robots.txt` +
      `sitemap.xml` once it is her real site.
- [ ] Swap every `etceterabusiness.com/concepts/by-alexisjan/` URL for her domain.
- [ ] Bump `?v=` on `css/site.css` and `js/main.js` together on every change.
- [ ] Fonts: Fraunces (SIL Open Font License), self-hosted in `assets/fonts/`.
