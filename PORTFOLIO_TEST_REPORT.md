# Portfolio 2.0 release checks

Tested 7 December 2026 on Windows with Node 24.15.0, Vite 8.3.8 and Chrome 158.0.8127.108. The production preview used `/shabda-sinha-portfolio/` with the public Pages URL supplied through `VITE_SITE_URL`.

## Build and delivery

- ESLint passed. The production build emitted the page, hashed assets, 404, robots and sitemap. The canonical URL, social metadata and Person data are generated at build time. The existing hash-based CSP and Pages workflow remain in place.
- The installed top-level packages match the project declarations. The production dependency audit reported zero known vulnerabilities. QA tools were installed outside the project.
- Verified all six PDF paths by downloading through Chrome and checking PDF signatures. The local public files match the approved source PDFs by SHA-256. Each detailed version has two pages, each condensed version one. The legacy résumé URL serves the detailed full-stack document.
- GitHub and the existing public portfolio returned HTTP 200. LinkedIn returned 405 to HEAD and 999 to automated GET. The site uses the supplied profile URL. Client case studies omit unverified demo and repository links.

## Browser and accessibility

Playwright exercised both themes at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels. Checks covered document width and visibility of each fixed-header control. A separate desktop-to-phone resize also settled at 320 pixels. The mobile menu uses the tablet breakpoint through 1023 pixels.

Checked all seven case-study dialogs, category filtering, Escape and focus return, Ctrl+K, skill search and project navigation, theme switching and persistence, navigation anchors, the role selector, all PDF download actions and clipboard contents. Exercised every node in the five architecture workflows. Checked the custom 404 document and sitemap on the actual subpath.

With motion enabled, Chrome mounted the badge, accepted a simulated drag, restored the portrait and mounted the contact playground. Scrolling TradePulse’s case study reached the fourth sticky scene. Selecting the shipping-cost preview changed its illustrative chart. Reduced motion displayed the static portrait. No page or console errors were reported in these interaction runs.

Automated axe-core scans returned zero violations for the selected WCAG A/AA tags on the main page in both themes, the command palette and an open flagship dialog. These checks cover the tested states. Full screen-reader, other-browser and physical-device audits are outstanding.

Seventeen current screenshots cover desktop, tablet and mobile, both themes, mobile navigation, project views, a detailed case study, architecture and the recruiter hub. See [screenshots](docs/screenshots/current).

## Comparable mobile lab measurements

Lighthouse 13.7.0 ran on local production previews with its default mobile emulation and simulated throttling. The original source was exported from the branch base and rebuilt with the same installed dependencies. Values are single-run observations and can vary between runs.

| Metric | Original | Portfolio 2.0 |
|---|---:|---:|
| Performance | 69 | 93 |
| Accessibility | 100 | 100 |
| Best practices | 92 | 100 |
| SEO | 100 | 100 |
| First contentful paint | 1.92 s | 1.92 s |
| Largest contentful paint | 2.53 s | 2.57 s |
| Cumulative layout shift | 0.0014 | 0 |
| Total blocking time | 1,552 ms | 187 ms |
| Entry JavaScript, gzip | 155.22 kB | 153.80 kB |
| CSS, gzip | 11.69 kB | 13.40 kB |

The final LCP was 0.07 s above the 2.5 s target. The run flagged back/forward cache eligibility. Field Core Web Vitals and real-user INP require production traffic.

A separate unthrottled headless Chrome scroll sample recorded 144 animation-frame intervals. Median was 6.1 ms and the 95th percentile was 36.4 ms. Nine intervals exceeded 34 ms. These intervals depend on headless scheduling and software rendering. After seven case-study open/close cycles and scrolling, Chrome reported zero open dialogs. Collected JS heap moved from 3.85 to 6.34 MiB as lazy modules and interactions warmed up. A longer device-based soak would be needed to characterize memory growth.

## Deployment

The candidate is local on `feature/portfolio-v2`. Publishing requires an approved merge or push to `main`, which triggers the existing GitHub Pages workflow. Instructions are in [README](README.md).
