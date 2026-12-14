# by.alexisjan — open items

Pitch mockup, one page (`index.html`), served as a concept at
`https://etceterabusiness.com/concepts/by-alexisjan/`. Built 2026-12-13,
enrichment pass and full visual redesign ("the working pattern notebook")
2026-12-14.

**Nothing on the page is marked placeholder any more.** Every open item lives
here only. The page shows only what we could source from her own accounts.

## Sourced and used
- Name as presented: `by.alexisjan`. Owner: Alexis (first name only).
- Instagram bio: "designing wearables for everyday" / "pnw pattern designer" /
  by.alexisjan@gmail.com / "avery top pattern is out now!". About 1.3k
  followers (shown as "1.3k on instagram").
- Linktree tagline: "designing crochet patterns you actually WANT to wear!"
- Avery Top (Ravelry): copy, sizes xs to 5x, skill level, gauge, hook, yarn,
  what's included, and the **$4.50 USD** price, the only dollar figure on the page.
- Partner links and code from Linktree (Hooks & Needles 20%, Thanks, I Made It
  Co. 10% with BYALEXIS10), labelled as partner / affiliate links.
- YouTube channel (public RSS feed, `assets/source/youtube/feed.xml`): Short
  titles and thumbnails. The "watch along" strip links six Shorts; the about
  section uses two stills ("it's finally fall!!" and "5 years ago - now").
  About copy draws on the titles "5 years ago - now", "a look into designing!",
  "wip wednesday!", "head to a coffee shop to get some work done!", the
  burnt-in caption "wear your crochet" and the title "you didn't spend hours
  and hours on it for it to live in your closet!".
- TikTok as of 2026-12-13: 785 followers (shown as "785 on tiktok").

## Needs Alexis
- [ ] **Permission for every photo and video still.** They are all hers:
      Ravelry pattern photos, the Linktree selfie (contact avatar), and
      the YouTube Short thumbnails (about, pattern shelf and watch-along).
      They still need her OK before launch, and higher-res originals would be
      better than video stills.
- [ ] **Permission for the maker / tester photos.** The "made on every body"
      gallery uses four maker versions from her Ravelry pattern page,
      captioned "avery top, maker version" with no names. Need her OK, ideally
      each maker's too, and whether she wants them credited.
- [ ] **Logo.** None found. The header and footer use a text wordmark
      (`by.alexisjan` in Young Serif). The favicon is a crochet chart
      "magic ring" with a single-crochet X, drawn for the site.
- [ ] **Her handwriting.** The margin notes ("avery top pattern is out now!",
      "you get to choose how deep the v-neck is!", "wip wednesday!", "just in
      case!") are her own words from her bio, listing and Shorts, set in a
      styled font (Shantell Sans at INFM 100 / BNCE 60). They do not claim to
      be her handwriting. A scanned sample of her real handwriting could
      replace them.
- [ ] **Brand / legal name and surname.** Is "by.alexisjan" the name she wants?
      Is "jan" part of her name? No surname is used anywhere.
- [ ] **Etsy listings and prices.** Etsy blocks automated fetches, so the page
      only links to the shop home. Need what's listed and whether prices match
      Ravelry.
- [ ] **Full pattern list and what's next.** The Avery Top is the only pattern
      we found. The pattern shelf shows two "in the works" cards built from
      her Shorts ("a look into designing!" with the "starting on the front
      panels!" still, and "wip wednesday!" with the blue top in progress).
      They name and price nothing. We do not know the blue WIP top is a
      pattern. Swap in real names, photos, sizes and prices when she has them.
- [ ] **About copy.** Built only from sourced lines (see above). "Five years
      ago my first freehand piece was a teal crochet top" reads the "5 years
      ago - now" Short; confirm the timeline, and offer her the chance to
      write it in her own words.
- [ ] **Newsletter provider.** None exists. The "get notified" form shows no
      demo badge, but it still never claims a signup: on submit it says
      nothing was sent and offers an email link and Instagram. To go live,
      paste the provider or `send.php` URL into `NEWSLETTER_ENDPOINT` in
      `js/main.js`.
- [ ] **Row counter.** "a row counter for your avery" is a small tool we
      added (saved per device). Confirm she is happy for it to carry the
      pattern's name. We did not build a size finder: we don't have her size
      chart.
- [ ] **Follower counts.** "1.3k on instagram · 785 on tiktok" is a
      2026-12-13 snapshot that will drift. Keep it, update it, or drop it.
- [ ] **Shop on-site, or link out?** The mockup links out to Ravelry and Etsy.
- [ ] **Affiliate disclosure wording.** Assumed both partner links pay her a
      commission. Confirm, and confirm both codes still work.
- [ ] **Domain.** Unknown. `og:url`, `og:image` and the JSON-LD `url` point at
      the ETC concept preview.
- [ ] **Contact email.** by.alexisjan@gmail.com is on the page; custom address?
- [ ] **Location wording.** "pnw" / "the pacific northwest" only, on purpose.
- [ ] **Reviews / testimonials.** None found; no reviews section, no ratings.
      36 Ravelry favorites (2026-12-13) and YouTube view counts are left off.
- [ ] **Avery Top yardage and the Etsy listing link.** "Also on etsy" goes to
      the shop home, not the listing.

## Before launch (ETC)
- [ ] Remove `<meta name="robots" content="noindex">`; add `robots.txt` +
      `sitemap.xml` once it is her real site.
- [ ] Swap every `etceterabusiness.com/concepts/by-alexisjan/` URL for her domain.
- [ ] Bump `?v=` on `css/site.css` and `js/main.js` together on every change
      (currently `20261214a`).
- [ ] No YouTube embeds: the concepts CSP blocks iframes from other hosts, so
      the video cards link out. On her own domain, embeds would be possible.
- [ ] **Fonts, all SIL Open Font License 1.1**, self-hosted from Google Fonts
      in `assets/fonts/`, subset to Basic Latin plus the punctuation the page
      uses (about 166 KB total):
      - Young Serif (display)
      - Shantell Sans, two files: body (wght 400-700, INFM 0, BNCE 0) and
        margin notes (wght 500, INFM 100, BNCE 60)
      - Martian Mono (specs, labels, dates)
      Re-subset if new copy needs characters outside that set.
- [ ] Ornaments are crochet chart symbols drawn for this site (sprite at the
      top of `index.html`); no third-party chart artwork is used.
