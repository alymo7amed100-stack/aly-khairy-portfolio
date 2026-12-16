## Summary

Build Ali Khairy's Arabic RTL portfolio so technicians can find the products, read the conditions, and follow service/download links directly.

```text
index.html            semantic content and metadata
src/                  Cairo fonts, responsive design, menu
public/               original SVG identity and social artwork
scripts/              deployment-aware metadata and OG PNG
tests/                content, accessibility and responsive checks
docs/                 acceptance evidence and architecture notes
```

## Evidence

- **Before:** Empty workspace without a runnable website.
  **After:** Production static build with all five product cards, keyboard navigation and local Cairo.
- Validation commands and actual results are recorded in docs/ACCEPTANCE.md.
- Tab Sprawl deliberately links to store search pending the owner's direct listing URL.

## Merge Danger

**Door:** two-way

Static files; revert the commit to undo. No database migration or customer data.

**Blast Radius:** website

Outbound destinations are external and may change. Set SITE_URL when attaching a custom production domain.
