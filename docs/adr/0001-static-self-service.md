# Keep the portfolio a static directory of independent offerings

The site presents tools and services but delegates downloads, eligibility checks, orders, and articles to their existing destinations. This preserves one source for operational conditions and avoids collecting device details, accounts, or payments in a second system. An integrated storefront would require new data ownership, security responsibilities, and service infrastructure outside the agreed scope.

Vite packages semantic HTML, local fonts, CSS, and minimal JavaScript into static files. Arabic remains in the HTML so search engines, assistive technology, and users with JavaScript disabled receive the same content. CSS/SVG illustrations avoid remote imagery dependencies; Cairo's Arabic and Latin subsets ship locally.

The layout uses three type levels and the specified navy/cyan/amber/blue-violet palette. Product names are explicitly isolated as LTR inside the RTL page. External links stay in the same tab to keep navigation predictable.

The unconfirmed Tab Sprawl listing uses a clearly labeled store search destination. A direct install button must not be added until the actual listing is confirmed. Deployment-aware metadata uses SITE_URL first, then Vercel's production hostname; no invented canonical domain is published.
