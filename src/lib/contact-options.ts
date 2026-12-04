/** Canonical contact-form option values. The `value` strings are what the
 * API validates and what goes into the e-mail (stable, English). The `id`
 * maps to a translated label in `common.form.interests.<id>` per locale.
 * Add a new option here + its label in each locale catalog to extend the form.
 */
export const interestOptions = [
  { id: "iosApp", value: "iOS app" },
  { id: "androidApp", value: "Android app" },
  { id: "iosAndroidApp", value: "iOS & Android app" },
  { id: "uxPrototype", value: "UI/UX & prototype" },
  { id: "appMaintenance", value: "App maintenance & updates" },
  { id: "filmDocumentary", value: "Film & documentary" },
  { id: "corporateBrandFilm", value: "Corporate & brand film" },
  { id: "cinematography", value: "Cinematography" },
  { id: "videoEditing", value: "Video editing & post-production" },
  { id: "eventCsr", value: "Event & CSR coverage" },
  { id: "website", value: "Website" },
  { id: "brandCompanyWebsite", value: "Brand or company website" },
  { id: "customWebApp", value: "Custom web application" },
  { id: "ecommerce", value: "E-commerce experience" },
  { id: "landingMotion", value: "Landing page & motion" },
  { id: "websiteRedesign", value: "Website redesign & speed" },
  { id: "wordpressCms", value: "WordPress / CMS platform" },
  { id: "webMobileApps", value: "Web & mobile apps" },
  { id: "littleOfBoth", value: "A little of both" },
] as const;

export const interestValues: readonly string[] = interestOptions.map((o) => o.value);

export const timelineOptions = [
  { id: "asap", value: "ASAP" },
  { id: "oneThreeMonths", value: "1–3 months" },
  { id: "threeSixMonths", value: "3–6 months" },
  { id: "justExploring", value: "Just exploring" },
] as const;

export const timelineValues: readonly string[] = ["", ...timelineOptions.map((o) => o.value)];

export const scaleOptions = [
  { id: "singleFlagship", value: "Single flagship page" },
  { id: "corePages", value: "3–6 core pages" },
  { id: "fullPlatform", value: "Full platform / multi-page" },
  { id: "notSure", value: "Not sure yet" },
] as const;

export const scaleValues: readonly string[] = ["", ...scaleOptions.map((o) => o.value)];
