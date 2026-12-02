# Live deployment — madebyimran.org

Live URL: https://madebyimran.org

Latest update published on **28 October 2026, 21:15 UTC**.

- Hostinger account: `u182908316`
- Hosting order: `1010222761` (active Unlimited plan)
- Successful build: `01a183b7-555c-71e8-b3f0-93036114a324`
- Framework: Next.js 16.4.3; Node.js 24
- Build command: `npm run build` → `next build --webpack`
- Start script: `npm start` → `next start`; the Hostinger Next.js preset manages the deployed server process.
- Build output: `.next`; Hostinger automatically packaged the Next.js server into its managed standalone deployment layout.
- Build concurrency: two workers (`experimental.cpus`).
- Private SMTP settings are configured in Hostinger: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `CONTACT_RECIPIENTS`. The password is absent from source and deployment archives. `NEXT_PUBLIC_SITE_URL` is `https://madebyimran.org`, and Next.js telemetry is disabled.
- Source was uploaded using the connector’s `hosting_deploy` operation from `artifacts/hostinger-source`. It contained no dependencies, build output, credentials or reports.
- Hostinger completed the build, switched the current version, and restarted the application successfully.

Before deployment the domain contained only `default.php`, Hostinger’s placeholder. No pre-existing portfolio or WordPress installation was found. The first attempted build (`01a17186-87ea-717c-9bc7-7016fae95a5a`) failed in Turbopack’s CSS worker startup. Switching to the supported Webpack build resolved it; the first successful remote build took 36.4 seconds. The latest colour/motion/SMTP update built and published in 49.5 seconds.

## Live verification

All ten Playwright suites passed against the HTTPS production domain (51.8 seconds):

- All ten content routes and canonical metadata.
- Film/digital selection, persistent switcher, remembered path and browser navigation.
- Film filters, native modal, Escape dismissal and focus restoration.
- Interactive collection tabs; intercepted contact success/error feedback; real cross-origin, input-size and honeypot validation without sending messages.
- Responsive layouts at 320, 390, 768 and 1440px, including reduced motion.
- 404 handling, sitemap, robots and generated Open Graph image.

A separate media check scrolled through visible images on the entry, film, digital, About and representative detail pages. Every checked image decoded successfully. No browser console errors or uncaught page errors were recorded.

Live mobile Lighthouse homepage results: **Performance 91 / Accessibility 100 / Best practices 100 / SEO 100**. Scores vary by network and test environment. Reports are in `reports/lighthouse-live-home.report.html`, `reports/browser-live-results.json` and `reports/live-media-console.json` (excluded from deployment).

The Hostinger dependency scan returned an empty vulnerability list. This scan can lag a deployment; it is not a guarantee against every vulnerability. Remote install also reported zero npm audit vulnerabilities.

## Content still to supply

The live portfolio still contains clearly disclosed sample projects and photography. Add the actual biography, project images, film embeds, compressed preview clips and social destinations in `src/content/portfolio.ts`. The contact address is configured and the form uses encrypted SMTP with both user-specified delivery destinations. TLS connection and mailbox authentication were verified without sending a message. Actual inbox placement has not been tested. No analytics provider is configured.

## Redeploy

1. Use Node 24, install with `npm ci`, and update the typed content or components.
2. Run `npm run lint`, `npm run typecheck`, and `npm run build`.
3. Run `npm run stage:hostinger` to generate a clean source directory. This replaces only the generated local staging directory.
4. Use `hosting_deploy` with domain `madebyimran.org`, path to that staging directory, type `nodejs`, nodeVersion `24`, appType `next`, rootDirectory `.`, outputDirectory `.next`, buildScript `build`, packageManager `npm`.
5. Poll `hosting_get-deployment` with the returned build UUID until `completed` or `failed`. Inspect failure logs before retrying.
6. Run `PORTFOLIO_BASE_URL=https://madebyimran.org npm test` and verify live page content.

The site is managed in [Hostinger hPanel](https://hpanel.hostinger.com). Keep the successful build UUID above as the known-good deployment reference. No paid plan or domain changes were made.

## Brighter design, cinematic motion and SMTP release

The current release adds luminous sky-blue surfaces, cobalt buttons and warm-yellow accents; thinner cinematic typography; refined navigation with active rules; SplitText line reveals, scroll-triggered editorial entrances, image parallax and reading progress. Reduced-motion modes were verified. All collaboration links target `/about#contact` with a precise offset beneath the sticky navigation.

The Node-only contact handler uses Hostinger SMTP on port 465 with TLS. From is the authenticated mailbox, destinations are fixed in private environment settings, and Reply-To is the validated visitor email. It includes length/origin validation, a honeypot and per-process rate limiting. Browser tests mock actual delivery, so they do not send email. No test message was sent during this release.

Live Lighthouse after the update: **Performance 91 / Accessibility 100 / Best practices 100 / SEO 100**. No browser console or page errors were observed during a separate normal-motion navigation and scrolling check. Hostinger blocks `.env` and `.env.local` downloads with HTTP 403.

Previous known-good deployment: `01a17188-83ce-7238-a265-122fe057c4e9`. Its source archive is retained at `artifacts/madebyimran-source-2026-10-25T05-31-27-915Z.zip`. That version has the earlier palette and mailto contact preview; the current SMTP settings are separate server configuration. Keep these values in Hostinger when redeploying; never replace masked read values into the environment set.

## Upright typography / field visibility update — 25 October 2026

Outfit now supplies headings and Manrope supplies body/navigation text. Italic font files and italic styles have been removed throughout the site. Contact entry fields use white backgrounds, dark text, visible blue-grey borders, rounded corners and prominent blue focus states. Mobile navigation was corrected to remain at the viewport bottom. The production build, lint and TypeScript checks pass; all ten local browser suites passed, with an additional manual check of field styling, absence of italic text and mobile switcher position. SMTP configuration and handler behavior are unchanged.

Deployment build: `01a172da-6219-70dc-9d6b-0392dd3d1d59`. Previous known-good release: `01a171d4-ad35-7276-a712-196aeec4d4d1`; retained source archive: `artifacts/madebyimran-source-2026-10-25T06-55-01-060Z.zip`.

### 25 October 2026 — refined identity
Published source prepared with charcoal/porcelain/stone/champagne palette, primary discipline headlines, and the split-fold M logo.
Build: 01a172e9-ea61-71f5-9d67-39aed05ff10f.
Local lint, type-check and production build passed. Route/media/accessibility and responsive/reduced-motion browser checks passed after adjusting caption contrast.
Rollback source before this visual update: artifacts/madebyimran-source-2026-10-25T11-40-06-276Z.zip.

### Text-led landing — 25 October 2026
Build 01a1737e-ff03-71a9-a2bf-a729084254de replaces the image entry panels with two text choices and a skippable session-based GSAP intro. Shared tagline: I tell stories. I build experiences. Local lint/typecheck/build, route accessibility, navigation and responsive tests passed. Source archive: artifacts/madebyimran-source-2026-10-25T14-37-27-262Z.zip.

### Centered side-by-side choices
Build 01a17387-a3cc-7326-a107-4cc73cf0b1e9: smaller centered Film/Digital choices in two desktop columns, animated underlines replacing arrows, gentler hover lift, and slower name introduction (session v2). Mobile choices stack. Lint, typecheck, production build and route accessibility passed.

### Atmospheric landing preview
Build 01a17390-1e8f-7188-bd37-76f438f6f72f adds static grain, warm light and desktop film/interface hover backgrounds. Checks: lint, typecheck, build, route accessibility, responsive layouts passed. Revert by restoring entry.tsx and globals.css from artifacts/rollback/landing-before-background/ and redeploying. Full prior source: artifacts/madebyimran-source-2026-10-25T14-55-31-880Z.zip.

### Transparent header
Build 01a17410-da96-7001-b20b-fb82dbea0558 removes header fill, blur and divider. Light pages use a dark header foreground and light document background; mobile's floating discipline navigation retains its readable surface. Lint, typecheck, build, route accessibility and responsive checks passed.

### Seamless landing/header canvas
Build 01a17416-0b06-73eb-b630-3c632c4689fd places the landing header over the full-height background so grain, light and hover imagery continue behind it. Other page headers keep their existing positioning. Desktop and mobile canvas/header both begin at y=0 with no horizontal overflow. Lint/typecheck/build passed.

### Looping candlelight
Build 01a17417-980e-70fd-b855-ff215c16a42d adds 19-second alternating light drift and an uneven 8.7-second opacity loop. Transform/opacity only; no video or JavaScript frame loop. Reduced motion disables both. Includes seamless header canvas. Lint, typecheck, build and animation/fallback checks passed.

### Animated cinematic grain
Build 01a17420-71f2-710f-b5d0-7703eff2ac40 moves the grain texture through eight discrete positions per 1.1-second loop. Overscan prevents exposed edges; reduced motion keeps the texture static. Lint/typecheck/build passed.

### Coarse film particles
Build 01a17425-0a22-727b-85a2-3a147cce6320 replaces soft noise with an irregular particle texture and sparse dust. No scratches or frame-flicker effect. Existing discrete grain movement, candlelight and reduced-motion fallback preserved. Lint/typecheck/build and visual asset checks passed.

### Reference-inspired dense film grain
Inspected houseontheclouds.com visually. Build 01a17428-a83f-70fe-a3a8-8cfb9ff8724e uses an independently generated dense monochrome texture, soft-light blending and a 0.72-second stepped loop instead of isolated particles. No scratches or frame flicker. Lint/typecheck/build passed; screenshot visually reviewed.

### Six real projects + social banner
Build 01a17483-c27b-7216-a775-ec5bf4349299 adds six owner-supplied websites with optimized public screenshots, individual project pages and live links; removes the two sample digital case studies. No unconfirmed technology, performance or delivery-date claims. New 1200×630 OpenGraph banner and downloadable public/social/madebyimran-share.png. Lint/typecheck/build passed; four browser suites passed, covering all routes, accessibility, responsive behavior, contact feedback and social metadata. Source archive: artifacts/madebyimran-source-2026-10-25T19-22-14-058Z.zip.

### Business-value digital studio redesign — 26 October 2026
Build 01a17668-5e81-7360-b31a-4e4b2bf7a890. Separate Website Design & Development and Mobile Apps sections, value proposition, collaboration process, accessible website carousel with button and touch navigation, and enriched project pages with verified technologies and business-value rationale. Public stack inspection and Kingdom package manifest used to avoid unsupported framework claims. Lint/typecheck/build passed; route accessibility, responsive layout, project links and mocked contact feedback passed (3 browser suites). Carousel advancement and lazy screenshot rendering manually verified. Source: artifacts/madebyimran-source-2026-10-26T04-11-36-578Z.zip.

### Sculptural digital studio redesign — 26 October 2026
Build 01a1767a-20ea-7102-bd86-c1899286751e. Reference-inspired rounded dark hero with original CSS sculpture, large typography, bright project cards, project-name strip and FAQ. Maintains value propositions, separate web/mobile services, carousel and verified project technologies. Prior source: artifacts/madebyimran-source-2026-10-26T04-28-06-869Z.zip. Lint/typecheck/build passed. Route accessibility and project/contact tests passed; narrow-mobile overflow corrected and responsive checks passed at all four widths.

### Smoked-glass WebGL hero — 26 October 2026
Build 01a17830-d7dc-711f-9088-7c724bf29368. Standalone three.js 0.169.0 hero replaces the CSS sculpture. Rounded extruded shards, PMREM studio lighting, iridescent hover, spring lift, cursor glow, moving seams, canvas-printed text and a homography-mapped selectable DOM layer. How I build shatters into five business-focused working principles; Back reassembles the pieces. Touch/reduced-motion/blocked-CDN paths use a complete static HTML experience. Previous hero archive: artifacts/madebyimran-source-2026-10-26T12-20-07-028Z.zip. Current source archive: artifacts/madebyimran-source-2026-10-26T12-30-05-900Z.zip. Lint/typecheck/build passed; route/accessibility/navigation/responsive checks (3 suites), fallback/focus tests (2), and actual WebGL render/shatter/return checks passed.

### Glass hero flicker/startup repair — 26 October 2026
Build 01a1783a-585d-7087-97ad-635a619a3611. Continuous geometry rebuilds removed; text is stable native HTML except during shatter/reassembly. Locally pinned minified three.js/RoomEnvironment/Inter eliminate external startup dependencies. Parallel module imports, no font-readiness delay, no entrance fly-in, DPR cap 1.5, and improved camera depth precision. Libraries retain licenses and vendor files are ignored by application lint. Lint/typecheck/build passed; native-text hover samples remained visible, no WebGL errors, shatter/return and focus passed. Reduced-motion/missing-library tests and all-route accessibility/responsive checks passed. Source archive: artifacts/madebyimran-source-2026-10-26T12-40-28-682Z.zip.

### Published annotation revisions — 26 October 2026


### Redeploy with latest changes — 28 October 2026
Build 01a18160-b8f3-73c5-945f-c02fa737e9ca redeploys the full portfolio with all updates since 26 October: mobile service disclosure controls, compact mobile reading layouts, image-first mobile service layout, website development guide with desktop sheet scrolling, and all prior cinematic/3D/studio features. Build completed in 52.2 seconds (9.0s dependencies, 25.7s build, 2.1s publish, 11.1s restart). Zero vulnerabilities. Live verification: HTTP 200, all content routes rendering correctly.
Build 01a17948-f31e-720e-866a-f9439bb14b91 publishes the centred 3D carousel with timed project/page previews, complete uncropped frames, shadows, plain arrows and bottom navigation. Removed marked brand/value/website-intro/tag sections and carousel hints/extra controls/links. Mobile Apps is now /mobile-apps and included in navigation/sitemap. Closing copy updated to a human invitation and Let’s talk. All six case studies expanded with purpose, audience, UX, design decisions, verified platform rationale and two real page captures. Lint/typecheck/build and five browser suites passed. Source archive: artifacts/madebyimran-source-2026-10-26T17-35-57-034Z.zip.
