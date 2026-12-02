# Made by Imran — film & digital portfolio

Next.js App Router, TypeScript, GSAP/ScrollTrigger, Tailwind CSS. Typed local content, no database; SMTP credentials stay in private Hostinger settings. Every sample project is visibly labeled as a demo/concept.

## Local development

Use Node **24.x** (`nvm use` reads `.nvmrc`). Stable versions verified from npm on 25 October 2026: Next.js 16.4.3, React 19.3.1, GSAP 3.15.0, Tailwind 4.3.3. `package-lock.json` pins the complete installation.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm start
```

Open http://localhost:3000. Production starts with `next start`, using the platform's `PORT`. Fonts are fetched at build time and self-hosted at runtime. The build environment must reach Google Fonts once.

## Structure

- `src/app`: landing, film, digital, About / Contact, detail routes, metadata, sitemap, robots, social image, 404.
- `src/components`: navigation/GSAP transitions, media/lightbox, filters, interactive devices, contact form.
- `src/content/portfolio.ts`: **single editorial content source**, including optional preview/player URLs and destinations.
- `public/images`: replaceable photographic placeholders, optimized through `next/image`.
- `tests`: browser, accessibility, responsive and route regression checks.
- `scripts/package-hostinger.mjs`: source-only deployment archive.

## Add a film

1. Add an object to `content.films` in `src/content/portfolio.ts`, following the `Film` type.
2. Set a unique lowercase `slug`, title, year, type, role, logline, synopsis, image and descriptive alt text.
3. Add a poster under `public/images` and reference `/images/name.jpg`. The filter list derives from your project types.
4. Optionally set `preview` to an HTTPS CDN URL for a silent WebM/MP4 **under 5 MB**. Leave it empty for a poster-only experience. Do not commit full-length films.
5. Set `embed` to `https://player.vimeo.com/video/VIDEO_ID` or `https://www.youtube-nocookie.com/embed/VIDEO_ID`. Regular watch/share URLs must be converted to these player forms.
6. Fill credits, still image paths, and genuine festival selections. An empty festivals list makes no awards claim.
7. Rebuild/redeploy. The new route, sitemap, filters and previous/next navigation update automatically.

## Add a web/app case study

Add an object to `content.cases`, following `CaseStudy`: slug, title, category, year, description, problem, process, decisions, verified results, stack, stage color, screenshot paths and optional live/store links. Use an approved Vimeo/YouTube embed URL in `recording` for a walkthrough. Leave unavailable URLs empty. Website projects appear in the carousel with an external Open website button; internal website detail routes are not generated. The current device visuals are interactive **concept demonstrations**; replace them with your actual interface in `src/components/devices.tsx` when preparing real cases. All demo brand names, imagery and text are sourced from `content.mockup` or `content.cases`.

## Replace before using as your real portfolio

All editorial replacements start in `src/content/portfolio.ts`:

- `name`, `surname`, `brand`, `tagline`, `description`: identity and SEO copy.
- `bio`, `approach`, `portrait`: biography and portrait; current photo is a landscape.
- `location`, `availability`: base and actual availability.
- `email`: public contact address, now configured as `Letstalk@madebyimran.org`. Private SMTP sender and recipients are configured separately in Hostinger.
- Every `socials[].url`: Vimeo, Instagram, GitHub, LinkedIn. Empty items say “Soon”.
- `film.heading`, `film.intro`, `film.poster`, `film.posterAlt`, `film.reelCaption`.
- `film.preview`, `film.reelEmbed`: currently empty; supply your reel and compressed silent loop.
- All four `films` entries: **Where the earth breathes, Between tides, A finer rhythm, After the sun** are fictional titles, dates, roles, summaries, and credits. Replace or remove them, and replace all photographs and alt text. Each project preview/embed is empty; festival lists are empty.
- `digital.heading`, `digital.intro`, `digital.capabilities`: match your actual services.
- Both `cases` entries: **Forma and Fieldnotes** are fictional concepts. Replace names, dates, brief, process, decisions, stack, screenshots and outcomes. No performance metrics or client endorsements are invented.
- `cases[].live`, `.appStore`, `.playStore`, `.recording`: empty until real URLs exist.
- `mockup`: demo shop name, copy, collection tabs, phone text and imagery.
- The logo is a typographic “mi” placeholder. Replace the shared brand mark in `navigation.tsx` and favicon `src/app/icon.svg` if supplying a final logo.
- Remove the visible “demo”, “concept”, “placeholder”, and “sample” notices in page components **only after** replacing the associated content. These are disclosure UI, not client content.
- Set `NEXT_PUBLIC_SITE_URL` to the confirmed HTTPS origin. The current default `https://madebyimran.org` is a proposed canonical URL, **not evidence of deployment or ownership**.
- Optional analytics: none installed. Add only the chosen provider with appropriate consent/privacy handling.

## Media and accessibility

Poster-first optimized images, lazy loading below the fold, hover-only previews, offscreen/document-hidden pausing, reduced-motion autoplay suppression, and a visible hero pause control. Full films load only when their native dialog opens; Escape closes it and restores focus. YouTube requests captions; Vimeo uses its own captions controls. **Upload accurate captions to your video provider** and verify them for each real film. Decorative silent loops contain no meaningful audio.

No full-length video is stored or served locally. No third-party player loads until explicitly opened. Empty player URLs show a clear coming-soon message. Player URLs are limited to Vimeo and YouTube privacy-enhanced origins.

The contact form sends through the server-side SMTP handler. The direct email link is an optional mailto fallback. Messages are delivered by the mail providers and are not stored in an application database. See the SMTP configuration and verification notes below.

## Hostinger deployment / redeployment

Verified official requirements:

- Node apps: Business or Cloud hosting; account entitlement must still be checked.
- Supported runtimes include Node 24; this project pins `24.x`.
- Framework: **Next.js** (backend/server application).
- Install: `npm ci`.
- Build: `npm run build` (uses `next build --webpack` for Hostinger compatibility).
- Start: `npm start` (runs `next start`).
- Root: archive root (`.`).
- Output: standard Next.js `.next` server build; **not** static export and **not** standalone. No custom entry file is needed when the Next.js preset correctly detects the scripts.
- Optional environment: `NEXT_PUBLIC_SITE_URL=https://your-confirmed-domain` at build time. Private SMTP settings are required for the contact form; see the SMTP section below.

Run `npm run stage:hostinger` to prepare `artifacts/hostinger-source`, a clean directory for the connector. It excludes dependencies, `.next`, credentials, local environment files, reports and other archives. Pass that directory to `hosting_deploy`; the connector packages it. `npm run package:hostinger` also creates a portable source ZIP for your own archive, under Hostinger’s 50 MB source limit.

Using the Hostinger plugin: list plans and websites, select the correct account/site, deploy a clean source directory with `hosting_deploy` (domain, path, type `nodejs`, appType `next`, nodeVersion `24`, outputDirectory `.next`, buildScript `build`, packageManager `npm`), then poll `hosting_get-deployment` until completion. The deploy tool packages the directory; exclude `.next`, dependencies, reports, local environment files and artifacts before passing it. Do not overwrite an unrelated existing site. If no chosen domain is available, use a free temporary domain after checking the plan. Confirm actual content on every live route after deployment.

**Hostinger connection:** verified on 25 October 2026. Target: `madebyimran.org`, account `u182908316`, active Unlimited hosting. The original remote Turbopack build failed while starting a PostCSS worker; builds now explicitly use Webpack and two static-generation workers. Authentication is managed by the Hostinger connector, with no tokens in this project. See `DEPLOYMENT.md` for the live deployment record when available.

Official references:

- https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/
- https://www.hostinger.com/support/how-to-select-the-node-js-version-for-your-application/
- https://nextjs.org/docs/app/getting-started/deploying

## Verification

Start the production test server with `npm start -- --hostname 127.0.0.1 --port 3107`, then run `npm test`. The isolated port avoids testing another local project accidentally. Tests use installed Google Chrome and check all content routes, metadata, axe accessibility, filters, remembered path, navigation, modal keyboard behavior, demo interaction, contact fallback, 320/390/768/1440px layouts, reduced motion, 404, sitemap, robots and social image. Reports/screenshots are written to `reports/` and excluded from deployment.

Lighthouse scores are environment-specific; see `reports/` and the delivered summary for measured local results. Local checks do not prove live hosting, embed availability or real film captions. Repeat after real media and contact information are added.

## Placeholder photography

Locally downloaded Unsplash reference photographs, used only as sample imagery:

- Mountain: https://images.unsplash.com/photo-1464822759023-fed622ff2c3b
- Coast: https://images.unsplash.com/photo-1518837695005-2083093ee35b
- Interior: https://images.unsplash.com/photo-1600210492486-724fe5c67fb0
- Desert: https://images.unsplash.com/photo-1509316785289-025f5b846b35

Replace with your own cleared project assets. No external photo requests occur at runtime.

## Local acceptance results — 25 October 2026

Lint (zero diagnostics), TypeScript checks and the Node 24 production build pass. All six browser suites pass, including axe checks across all ten content routes and responsive layouts at 320, 390, 768 and 1440px. No browser page errors were observed.

Mobile Lighthouse results on the local production server:

| Page    | Performance | Accessibility | Best practices | SEO |
| ------- | ----------: | ------------: | -------------: | --: |
| Landing |          92 |           100 |            100 | 100 |
| Film    |          93 |           100 |            100 | 100 |
| Digital |          90 |           100 |            100 | 100 |

Scores vary between runs and must be repeated on Hostinger after deployment and after real media is added. Reports live in `reports/lighthouse-*.report.html` and are intentionally excluded from the deployment archive.

Tooling note: Next.js’s current bundled lint plugins declare ESLint 9 compatibility. ESLint is pinned to 9.39.5 to avoid unsupported peer dependencies; npm currently emits an upstream deprecation notice for that version during installation. The application lint/type/build checks themselves finish without warnings. Upgrade the linter when the upstream plugin compatibility declarations support it.

## Production deployment

The portfolio is live at **https://madebyimran.org**. See [DEPLOYMENT.md](DEPLOYMENT.md) for the successful Hostinger build ID, verified settings and redeployment procedure. The live homepage measured **91 performance, 100 accessibility, 100 best practices, 100 SEO**; all six browser suites passed on production. Run `PORTFOLIO_BASE_URL=https://madebyimran.org npm test` to repeat the live checks. Real project media remains to be supplied; the SMTP contact destination is now configured.

## Contact form and SMTP

All collaboration links and the header Contact link go directly to `/about#contact`. The form posts JSON to the Node-only `/api/contact` route. It validates field sizes, checks the request origin, uses a honeypot and a basic in-memory rate limit, and sends plain-text email through Hostinger SMTP with TLS on port 465. The sender is the authenticated mailbox, and Reply-To is the validated visitor email. The visitor cannot choose the sender or delivery destinations.

Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` and comma-separated `CONTACT_RECIPIENTS` in Hostinger’s private environment settings. Never put the real password in a source file or a `NEXT_PUBLIC_*` variable. The mailbox password is deliberately absent from this repository and all source archives. The configured production sender is `Letstalk@madebyimran.org`; delivery is addressed to both user-specified inboxes through server settings.

SMTP TLS connectivity and mailbox authentication were verified without sending a message. Browser tests intercept successful/error submissions, and real API tests validate rejection paths and the honeypot without sending mail. They do not prove actual inbox placement. Form success means the outgoing SMTP server accepted the message; spam filtering and recipient delivery remain the mail providers’ responsibility.

To change the password, replace the complete environment-variable set in Hostinger, preserving every existing value; the API masks values on reads, so never copy those mask strings into a replacement. Rebuild/redeploy after changing environment settings.

## Cinematic motion and colour update

The current direction combines luminous sky blue, cobalt and warm yellow, with deeper blue film pages and airy digital/contact surfaces. Navigation uses fine active rules, upright Manrope lettering and a restrained glass surface. Headings use upright Outfit with no italic styles. GSAP SplitText creates masked line reveals, ScrollTrigger drives editorial entrances, image parallax and a reading-progress line; all contexts and text splits are reverted on route changes. Reduced-motion visitors receive the static design.

The current release passed all **ten** browser suites on production, including contact-link targeting, safe validation checks and motion-preference changes. See `DEPLOYMENT.md` for the current build and rollback reference.

## Upright typography and visible form fields

The latest typography uses Outfit for headings and Manrope for body text, with no italic fonts or styles. Contact inputs, select and textarea now use white surfaces against the pale-blue contact section, dark text, visible blue-grey borders, rounded corners and distinct blue focus highlights. SMTP configuration and delivery behavior are unchanged.


### Refined identity — 25 October 2026
Charcoal (#211e24), porcelain (#f5f1ec), stone (#e6e1da) and champagne (#c9ad86) replace the blue palette. Film & Documentary and Web & Mobile Apps are the primary entry headlines; supporting statements are smaller. The custom split-fold M and outlined wordmark are in public/brand. Upright typography and visible white contact fields are preserved.

### Text-led landing (25 October 2026)
The home page uses a GSAP introduction: madebyimran fades away, the tagline appears and settles above the Film & Documentary / Web & Mobile Apps links. The sequence lasts about 2.3 seconds, runs once per browser session, and can be skipped by clicking or tapping the page or using Skip intro. Reduced-motion visitors see the choices immediately. Edit the introduction in src/components/entry.tsx; shared tagline metadata is in src/content/portfolio.ts.

The entry choices now sit left/right on desktop with centered, smaller type. On narrow screens they stack for legibility. Arrows have been replaced by fine animated underlines; hover/focus lifts the text gently. The name introduction now enters over 0.85 seconds, holds 0.65 seconds, and fades over 0.8 seconds. Session key v2 lets existing visitors see the refined sequence once.

### Live digital portfolio and social banner
The digital portfolio now contains Polymarph, Free & Easy Convert (Utilities Online), AudioForge, SpeedTest, Abridge Consulting and The Kingdom Alliances. Screenshots are public homepage captures in public/images/work. Project descriptions cover observable experiences; dates, technology stacks and quantitative outcomes remain omitted pending owner details. There are no app-store links because only website links were supplied. Film entries remain sample content. Edit the six entries in content.cases to add confirmed project scope, stack, dates or results.

Social sharing: src/app/opengraph-image.tsx generates a 1200×630 branded banner. A downloadable copy is public/social/madebyimran-share.png. Regenerate this file when editing the generated image. Shared links may retain an old image until the social network refreshes its cache.

### Business-focused digital services redesign (26 October 2026)
/digital now separates Website Design & Development and Mobile Apps, with business-value explanations, a four-stage collaboration process and an accessible, touch-scrollable website carousel. Each project links to a detailed page with intended business value, design decisions, confirmed technologies and a direct external link. Public asset inspection confirms WordPress on Polymarph, Utilities Online, AudioForge, SpeedTest and Abridge; React in the two utilities plugins; GSAP on Polymarph; Elementor on Abridge. Kingdom's local package manifest confirms React/Vite/Firebase/Tailwind alongside its public bundle. No Next.js or Node.js claims are attached without project-specific evidence. Mobile is presented as a service; no unprovided app releases or store links are invented. Carousel: src/components/project-carousel.tsx. Values and service copy: src/app/digital/page.tsx. Project data: src/content/portfolio.ts.

### Sculptural studio direction (26 October 2026)
The digital service landing uses a reference-inspired rounded dark hero, an original CSS sculptural field, large upright typography, bright project cards, a project-name strip and service FAQ. All branding, text and projects are madebyimran content; no reference-site client logos, testimonials, statistics or media are copied. The sculpture animates only with transforms and stops for reduced motion; mobile uses a static composition. Prior design source archive: artifacts/madebyimran-source-2026-10-26T04-28-06-869Z.zip.

### Smoked-glass WebGL hero (26 October 2026)
The digital hero is an isolated, standalone HTML/CSS/JS experience at public/glass-hero/index.html, embedded by /digital. It uses three.js 0.169.0 and RoomEnvironment through a jsDelivr import map, with a generated canvas text atlas, rounded extruded cell geometry, pointer tilt/lift/glow, and shatter/reassembly into five working principles. Inter is loaded as a variable web font. All glass imagery is generated in code; no large media is added.

Edit the selectable HTML copy and the matching canvas text in public/glass-hero/glass.js together. Hero links navigate the top-level portfolio. Touch, reduced motion, missing WebGL and blocked-CDN cases use the complete static HTML version; the two views, contact links and focus behavior remain available. Animation pauses when hidden and renderer, textures and geometries are disposed on exit. The previous sculptural hero is preserved in artifacts/madebyimran-source-2026-10-26T12-20-07-028Z.zip.

### Glass hero stability/performance fix
The hero now keeps native DOM text visible at rest and during hover. Canvas text slices are shown only during shatter/reassembly, avoiding continuous letter clipping and depth-buffer shimmer. Geometry is created at initialization/resize rather than rebuilt 45 times a second. The pinned minified three.js library, RoomEnvironment and Inter font are served locally from public/glass-hero/vendor with upstream licenses; vendor source is excluded from app linting. Graphics imports load in parallel, the font no longer blocks initialization, DPR is capped at 1.5, and the entrance fly-in is removed. The static HTML stays readable while graphics initialize. Tests cover fallback when the local graphics module is unavailable.

### Annotation revisions — local review
The digital page now removes the project-name strip, value section, website introduction and service tags. Mobile app services have moved to /mobile-apps, linked from the hero and project area. The closing copy is “Have a project in mind? I’d be glad to hear about it.” / “Let’s talk”. The website carousel uses a smaller centred 3D frame, perspective side cards, shadows and bottom controls. The slideshow advances projects every 8 seconds and alternates captured public page/tool views every 3 seconds; it pauses on hover/focus, offscreen, hidden tabs and reduced motion. Pause/play and manual page-preview controls remain available. These are real captured views, not embedded live third-party sessions. Preview pages are listed in websitePreviews in src/content/portfolio.ts. The annotation-friendly route remains /digital?annotate=1. This revision is for local review; not published by this task.

### Final carousel and case-study revisions
The carousel now shows its full 1440×1000 captured viewport inside a proportionally sized frame, with stage height derived from container width and room for the shadow. Navigation uses plain line-arrow SVGs, without circles. Hint text, pause button, manual preview controls and duplicate project/live links have been removed at the owner’s request. Automatic rotation and hover/focus pause remain. Centre windows open project pages. All six project pages now include purpose, audience, three UX explanations, design direction, three implementation/platform explanations, business value and two real page captures. These describe observed features and confirmed technologies; no invented performance or revenue metrics are attached.

### Direct website showcase
Website previews are non-clickable. The selected project has an Open website button overlaid inside the selected preview image, opening the actual website in a new tab. Internal /digital/[slug] pages and their sitemap entries have been removed. Project content remains in content.cases for easy editing.

### Digital studio redesign — 27 October 2026
The digital page now uses a native, annotation-friendly layout inspired by anfalova.art: a large wordmark, floating homepage gallery, oversized statement, dark services panel, six real project showcases, process and contact. Palette: charcoal `#1c1c1b`, black `#090909`, white `#ffffff`, muted grey `#aaaaaa`, signal red `#e81919` (lighter `#ff6666` for small text contrast). Inter Tight is loaded with next/font. Typography stays upright, following the owner's preference.

Implementation: `src/components/digital-studio.tsx`, `src/app/digital/page.tsx`, and scoped `.ds-*` styles. Screenshots and live destinations come from `content.cases` and `websitePreviews`; add or edit a website there. All project previews link directly to the actual website in a new tab. The mobile hero gallery swipes horizontally. GSAP contexts and ScrollTrigger instances are cleaned up; reduced motion shows the complete static layout. There is no iframe or WebGL startup dependency. The landing and film pages retain their design. No subscription pricing, client metrics or fictional projects have been added.

Pre-redesign rollback source: `artifacts/madebyimran-source-2026-10-27T16-34-32-806Z.zip`. This redesign is a local preview until published.

The hero gallery now uses `src/components/liquid-gallery.tsx`: a right-to-left repeating ribbon with a canvas strip deformation at the viewport edges. The images come from the existing website homepage previews, while native links retain keyboard and touch access. Hover/focus pauses the ribbon; focused projects move into view. Reduced motion and image-decode failures retain a static horizontally scrollable gallery. Drawing is capped at 30fps and 1.5 device pixel ratio; rendering pauses offscreen and in hidden tabs. Resize/intersection observers, event handlers and animation frames are cleaned up on unmount.
The ribbon also supports pointer/touch dragging with pointer capture, a short inertial coast and click suppression after a drag (ordinary clicks still open website links). A taller 680px drawing surface keeps the bent top and bottom edges visible. Edge-only blur and cached red/cyan channel overlays provide the refractive color separation; the middle cards stay sharp. All added pointer listeners are removed on unmount.

### Gallery performance and page scrolling
Blur/color effects are now baked into 660px cached textures once during initialization. The frame loop uses plain image draws, renders centre cards in one draw, sets sizes only on resize, and uses native display cadence instead of a 30fps gate. Local Chrome frame sampling at 1440×900 improved from roughly 275ms/frame to 16.6ms/frame (100-frame sample; hardware-specific). Scroll adds a damped horizontal offset to the ribbon. GSAP ScrollTrigger controls compact sticky navigation, the statement reveal, services-panel scaling and project image/text reveals. Reduced motion disables these transitions. Tests cover scroll navigation, gallery dragging, accidental-click suppression, keyboard focus, accessibility and responsive layout.
The hero now remains sticky while the opaque rounded content sheet scrolls over it. Gallery tint overlays were removed; edge blur is cached at initialization and blended progressively toward the viewport edges. The middle retains the original screenshot colors. Reduced-motion visitors get normal non-pinned flow.

### Accent typography and gallery startup
The reference site uses Apophis italic. No Apophis font file is included in this project. The accent declares Apophis first and uses the open-source Bodoni Moda italic via next/font as a temporary fallback. Supply a licensed Apophis WOFF2 file to complete the exact typeface match; do not copy the reference site's font binary.

The gallery keeps its static fallback hidden during normal-motion initialization and reveals the positioned canvas and native links together on the first drawn frame. Reduced motion retains the static gallery, and image decode failure reveals the fallback. Hero previews now reuse the same original compressed WebP URLs for DOM images and canvas to avoid duplicate optimized/original downloads; all six load eagerly. Website labels remain visible and move with the corresponding links. A delayed-image test covers the first-load handover.

### Responsive ribbon and image clicks
The ribbon draws enough repeated instances to cover every viewport, rather than wrapping only the six originals. Cards grow to 900px wide at 4K; caption size, cached texture resolution, drawing height and curve amplitude adapt to viewport width and height. Image and caption are cached together, so both use identical deformation and progressively blended blur without duplicated sharp edge glyphs. Pointer hit testing follows the curved image boundaries (including repeated copies); clicks on empty canvas or after dragging do not open a website. Native links remain for keyboard and reduced-motion access. Tests sample canvas coverage at eight sizes from 320×568 through 3840×2160, verify no oversized chain gaps, and verify the actual website destination opens. A local 4K sample averaged 16.6ms/frame with no frames over 34ms; results depend on hardware.

### Mobile text-safe hero layout
At widths up to 900px the hero switches from pinned/absolute positioning to normal vertical flow: header, intro, ribbon and scroll links. The ribbon height still adapts to card dimensions, but its top position follows the actual text height. A 48px gap includes room for the intro entrance animation. Longer copy grows the hero rather than being covered by the gallery or following content. A regression test checks 320/390/430px phones, 768px tablet and 844px landscape, then inserts twelve sentences and enlarges intro text to 26px to verify every region remains separate.

The hero ribbon is now a draggable visual showcase with no website hyperlinks or click-to-open handler. Website destinations remain in the Selected Websites section. A static compositor mask progressively fades the outer 15% on either side, including the image and its caption, so blurred edges blend into the background rather than cutting off abruptly.

The opacity edge mask was reverted at the owner's request. Edge softness now interpolates between three cached low-blur textures using a smooth curve, avoiding the obvious transition between sharp imagery and a single heavily blurred texture. Images and captions still share the same geometry and blur. The centre remains sharp.

### Refined landing — 28 October 2026
The landing page now uses a larger role statement and three equal typographic portals with fine dividers, smaller descriptions and restrained underline motion. The headline is “Filmmaker, media creator and developer”; the three paths are Film / Documentary & Digital Media, Website / Development, and Mobile App / Android & iOS. All copy and destinations are in `entryContent` in `src/content/portfolio.ts`. The logo and clean charcoal background remain. Mobile stacks the three paths in content flow and keeps the footer separate. Tests cover accessibility, routes and header/footer separation at 320, 390, 700, 881, 1440 and 3840px. Previous landing source: `artifacts/madebyimran-source-2026-10-28T17-28-55-370Z.zip`.

### Film archive hero concept

`public/film-archive/index.html` is the self-contained hero requested in the supplied brief: one style block, one script, Google Fonts, and remote CloudFront media. `/film` embeds it with an accessible title and retains the existing film projects below it. The iframe isolates its fixed layers, scroll dolly, menu, and splash from the rest of the portfolio.

This is **demo content**: the wordmark, splash, bio name, alt text and metadata now use madebyimran. Replace the wildlife biography, headline, Field Notes date, cities, email, avatar, 21 shot records (titles, places, notes and asset IDs), and the intro video URL before treating it as Imran's actual work. All media URLs remain the exact supplied URLs; no film files are stored in the repository. The original film page is preserved at `artifacts/film-hero-backup/page.tsx`. Restore that file to `src/app/film/page.tsx` to revert the hero integration.

The intro has a Skip action, a loading timeout, and autoplay/error fallbacks. Reduced motion skips the film. The sphere supports pointer drag, keyboard-openable cards, a flat archive grid, and an Escape-dismissable lightbox/menu. Its lifecycle cancels animation, timers and listeners and revokes temporary image URLs on page exit. The sample intro preloads remotely as requested; its initial network cost depends on that third-party video.

Film mobile viewer: the image viewer uses a dark reading surface and hides/inerts background archive content while open. Its photo, title, location, and note stay in normal flow; phones and short landscape screens scroll within the viewer. Portrait shots retain their shape. The portfolio project link sits outside the iframe rather than over its dialogs. Field Notes links to the film projects; Studio and Contact use the existing portfolio routes. Mobile regressions cover 320–1024px, long descriptions, portrait shots, and reachable close controls. The pre-fix archive is saved at `artifacts/film-hero-backup/before-mobile-fixes.html`.
