# Acceptance evidence

Validated December 16, 2026 in this workspace.

- [x] All five requested product/service cards; first-person Arabic, RTL, Cairo and Aly Khairy 🍊 signature.
- [x] Original local CSS/SVG artwork; local font files; no remote imagery or tracking.
- [x] Three responsive typography levels, specified colors, visible keyboard focus, reduced-motion support.
- [x] Production build with original social preview PNG, favicon, descriptive title, description and Open Graph metadata.
- [x] Static content and internal destination checks: 4 passing tests.
- [x] Chromium checks: 6 passing tests covering 320, 390, 768 and 1440px, menu interactions, skip link and no-JavaScript content access.
- [x] axe WCAG 2.2 A/AA checks at all four sizes: zero violations. Automated checks do not establish full conformance.
- [x] No horizontal overflow, no runtime exceptions, Cairo loads for Arabic, no replacement characters.
- [x] Desktop and mobile screenshots manually inspected; Arabic glyphs render, controls and content remain readable.
- [x] ACU, AUTO-MODEL, blog, service portal, support site and Chrome store search returned HTTP 200 on the validation date.
- [x] README, domain glossary, ADR, CI workflow, PR description, and Vercel configuration present.

## Delivery boundaries

- Tab Sprawl has a transparently labeled Chrome Web Store search link. A direct install listing needs the owner's verified URL.
- No Git remote was supplied. The authenticated GitHub CLI account differs from the identity's public release owner. Local main/feature branches and a PR body are prepared; no repository was created under an assumed owner.
- No Vercel project or domain was supplied. The production artifact is deployable; it has not been published. Custom canonical domains come from SITE_URL; Vercel host metadata is detected at build time.

## Reproduce

Run npm ci, npm run check, npx playwright install chromium, and npm run test:e2e. Screenshots are saved under ignored artifacts/ as portfolio-320.png, portfolio-390.png, portfolio-768.png, and portfolio-1440.png. GitHub Actions uploads those screenshots on PR runs.
