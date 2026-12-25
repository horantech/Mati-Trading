# DMIT Investment & Trade PLC — Website

Corporate website for **DMIT Investment & Trade PLC** (formerly Mati Trading PLC), a diversified Ethiopian trading company with seven business lines. The coffee line keeps the Mati Coffee name. The site is in English, Amharic and Afaan Oromo.

Built by Horan Technologies with Next.js 15, Tailwind CSS 4 and TypeScript, exported as a fully static site.

## Commands

```bash
pnpm install
pnpm dev        # http://localhost:3000  (English home)
pnpm build      # static export to ./out
pnpm start      # serve ./out locally
```

## Deploying

`pnpm build` produces a static `out/` folder. It can be hosted on Vercel, Netlify, Cloudflare Pages or any cPanel/Apache host (upload the contents of `out/`).

- English is the default language: `/` serves the English site, and `/am/` and `/om/` hold the Amharic and Afaan Oromo versions.
- Every page has hreflang alternates, and `sitemap.xml` and `robots.txt` are generated.

## Where things live

| What | Where |
|---|---|
| Contact details, domain, form email | `src/lib/site.ts` |
| English text (source of truth) | `src/content/en.ts` |
| Amharic / Afaan Oromo text | `src/content/am.ts`, `src/content/om.ts` |
| Business lines (order, images) | `src/content/divisions.ts` |
| Image slots | `src/content/images.ts` |
| Brand colours & fonts | `src/app/globals.css`, `src/lib/fonts.ts` |
| Logo files | `public/brand/` |

## Images

Every image slot shows a branded placeholder until a photo is added. To add one, save the original (`.jpg`, `.jpeg` or `.png`, any size) as `public/images/<slot>.jpeg` and rebuild.

The build optimises images automatically. `pnpm build` first runs `scripts/optimize-images.mjs`, which writes four WebP sizes next to each original (`<slot>.webp` up to 2400 px, plus `-1800`, `-1200` and `-640`). Each photo lists all of them so every screen downloads only the size it needs, and the URLs carry a content hash (`?v=…`) so `vercel.json` can cache them for a year. The heavy originals are then removed from `out/`. Run `pnpm images` to optimise without building, or `node scripts/optimize-images.mjs --force` to regenerate everything. **Commit the generated `.webp` files**: the originals are gitignored, so Vercel builds only from the WebP files. Prompts for generating all 29 images are in **[docs/IMAGE_PROMPTS.md](docs/IMAGE_PROMPTS.md)**.

## Contact form

The form posts to [FormSubmit](https://formsubmit.co) and delivers to `site.formEmail` (ardaajilaa@yahoo.com), with a copy to `site.formCc` (borugelchu@yahoo.com).

- **First submission:** FormSubmit sends an activation email to that address. Click the link once and later messages arrive normally.
- **To change the recipient:** edit `formEmail` / `formCc` in `src/lib/site.ts`, rebuild, and activate the new address the same way.

## Brand

Source: *DMIT Brand Identity Presentation* (Horan Technologies, December 2026), direction **03 Step**.

- **Logo:** the Step mark (a bold D whose open space is an arrow, climbing out of two yellow stairs) with the DMIT wordmark and INVESTMENT & TRADE PLC descriptor. Vector outlines were extracted from the primary-logo slide into `src/components/Logo.tsx`. The D and lettering use `currentColor` (white on dark, black on light). The stairs stay Yellow, and turn white on a yellow background, as in the brand deck.
- **Icons:** `public/brand/favicon.svg` and `apple-touch-icon.png` follow the app-icon use: a white mark on a black rounded square.
- **Palette:** Yellow `#FDCB38` and Black `#0B0B0C` lead, with Tint `#FFE48F`, Soft `#F6F4EE` (page background) and White. In code: `coal-*` for the blacks, `accent` / `accent-light` for Yellow / Tint. `accent-dark` `#7F5C00` is a darker yellow for accent text on light backgrounds, because Yellow on Soft is unreadable.
- **Type:** Sora for all website text: SemiBold (600) headlines with slightly tight tracking, Regular (400) body. It loads as one variable font file. Sora is geometric and slightly wide, so it echoes the logo lettering without the playfulness of Unbounded, the face the brand deck names. Unbounded and then Inter were tried and rejected in December 2026. The logo keeps its own lettering, because that's vector artwork. Noto Sans Ethiopic for Amharic.
- **Coffee palette (Mati Coffee):** Espresso Night `#241206`, Roasted Umber `#7A4B2E`, Coffee Gold `#D08A36`, Highland Cream `#F9ECD8`, Forest `#1E4D3B`. These are used for a few coffee-page details and the forest-toned photo placeholders.

## Content to confirm with the client

- [ ] Final domain (`site.url`)
- [ ] WhatsApp, social links (address, emails and phones are confirmed)
- [ ] Leadership names, roles and photos (About page)
- [ ] Export markets listed on the homepage (Europe, Middle East, Asia, North America)
- [ ] Coffee facts: altitude range, harvest months, grades offered
- [ ] Cup of Excellence wording (currently "the family behind Mati Coffee")
- [ ] Native-speaker review of Amharic and Afaan Oromo copy (see notes below)
- [ ] Final AI photography (see `docs/IMAGE_PROMPTS.md`)

### Translation review notes

- **Amharic:** harvest months are given in the Ethiopian calendar (ጥቅምት – ጥር). "2020" is marked እ.ኤ.አ. in the award text. Coffee trade terms (ሎት, ናቹራል, ካፒንግ) and "PLC" → ኃ.የተ.የግ.ማ. should be checked.
- **Afaan Oromo:** several loanwords (loottii, sampila, loojistiksii, swiichgiyaroota) need checking. The singular/plural imperatives on buttons are mixed. The "Electrical equipment & appliances" name repeats *Meeshaalee*.
