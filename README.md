# Ali Khairy / Aly Khairy 🍊

Arabic RTL portfolio for an independent mobile software technician in Cairo. Semantic HTML, CSS/SVG artwork, self-hosted Cairo, and a small navigation module; no framework runtime, database, accounts, tracking, payment flow, or message gate.

## Run and build

Use Node 22.12+ (or a supported newer LTS) and npm.

```sh
npm ci
npm run dev
npm run check
npm run preview
```

Vite prints the development URL. Production files are in `dist/`. Preview serves the production build on port 4173. There are no required secrets.

## Vercel

1. Push this repository to your chosen GitHub repository.
2. Import it in Vercel, use the **Vite** preset, `npm run build`, and output `dist`.
3. Deploy the chosen production branch. Vercel supplies the hostname used for canonical metadata, Open Graph image URLs, and the sitemap.
4. For a custom domain, set `SITE_URL=https://your-domain.example` to your actual domain and rebuild. This overrides Vercel's generated hostname. Do not commit credentials.

The build converts the original local `public/og.svg` to a 1200 × 630 PNG for social crawlers. Page artwork remains inline SVG/CSS. Unknown paths return 404; this single page does not need an SPA catch-all rewrite.

## Git / PR workflow

```sh
git remote add origin <your-github-repository-url>
git push -u origin main
git push -u origin feat/portfolio
gh pr create --base main --head feat/portfolio --title "Build Arabic technician portfolio" --body-file docs/PR.md
```

A GitHub Actions workflow runs production checks plus Chromium accessibility and responsive tests. Merge after green CI; Vercel deploys main and provides preview deployments for PRs. A local branch is prepared without choosing a remote owner on your behalf.

## Checks

```sh
npm run check
npx playwright install chromium
npm run test:e2e
```

See [acceptance evidence](docs/ACCEPTANCE.md). Browser checks cover Arabic/Cairo, horizontal overflow at 320/390/768/1440px, visible control bounds, mobile navigation, Escape/outside-click dismissal, hash targets, keyboard skip link, and axe WCAG 2.2 A/AA violations. Full-page screenshots are written to ignored `artifacts/`.

## Edit content

- `index.html`: text, semantic sections, links, SEO. Preserve Arabic text as UTF-8.
- `src/style.css`: three type levels, identity tokens, responsive layout, motion preference.
- `src/main.js`: menu and current year only.
- `public/`: original favicon and social artwork; no remote images.
- `scripts/postbuild.mjs`: social PNG and deployment-aware SEO.
- [Glossary](GLOSSARY.md) and [architecture notes](docs/adr/0001-static-self-service.md).

## Link provenance and limits

Checked on December 16, 2026. The supplied ACU release and Dev-Unlocker blog are the primary sources. The blog's apps page links AUTO-MODEL's official releases, and its navigation links GSM-FIRMWARE and the service portal.

| Product        | Destination                                                        | Notes                                                                                                                        |
| -------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| ACU iCloud Pro | https://github.com/alymo7amed100-stack/acu-updates/releases/latest | Supplied release page; download and ordering happen in the Windows app. Do not check the device before submitting; checking itself can cause support to reject the device.                                          |
| AUTO-MODEL     | https://github.com/ALYKHAIRY/auto-model-releases/releases/latest   | Linked by https://dev-unlocker.blogspot.com/p/apps.html.                                                                     |
| Dev-Unlocker   | https://dev-unlocker.blogspot.com/                                 | Supplied blog; service portal linked by its navigation.                                                                      |
| Portal         | https://dev-unlocker.com/                                          | External service; no in-site account or checkout.                                                                            |
| GSM-FIRMWARE   | https://gsm-firmware.com/                                          | Linked by the supplied blog.                                                                                                 |
| Tab Sprawl     | https://chromewebstore.google.com/search/Tab%20Sprawl              | Transparent store search fallback, **not a verified direct install URL**. Replace once the owner supplies the exact listing. |

Claims come from the brief: **40 tools**, **100% refund on rejection**. There is no free service that tells whether a device is Clean or Lost; do not check the device before submitting. No invented ratings, customer totals, response time, guaranteed success, or Apple affiliation. External services can change; a successful link check is not an audit or endorsement of their operation.
