/** Content for the /mobile-apps section and the /contact page. */

export const mobileProfile = {
  name: "M. Imran Abid",
  title: "Freelance iOS & Android app developer",
  headline: "Apps people keep on their home screen.",
  intro:
    "I design and build native-quality iOS and Android apps — from the first sketch to the App Store and Google Play. One developer, accountable for product thinking, interface design, engineering and launch.",
};

export const techStack = [
  "Swift",
  "SwiftUI",
  "UIKit",
  "Kotlin",
  "Jetpack Compose",
  "Flutter",
  "React Native",
  "Firebase",
  "Supabase",
  "Node.js",
  "REST & GraphQL",
  "Stripe",
  "Apple Pay",
  "Google Pay",
  "Push notifications",
  "Maps & location",
  "In-app purchases",
  "Analytics",
];

export const mobileServices = [
  {
    id: "ios",
    title: "iOS app development",
    short: "Swift · SwiftUI · iPhone & iPad",
    detail:
      "Fluid, native iPhone and iPad apps that feel at home on iOS — built with Swift and SwiftUI and polished down to haptics and animations.",
    href: "/mobile-apps/ios",
  },
  {
    id: "android",
    title: "Android app development",
    short: "Kotlin · Jetpack Compose · Material 3",
    detail:
      "Modern Android apps with Kotlin and Jetpack Compose, tuned for the huge range of Android devices, screen sizes and OS versions.",
    href: "/mobile-apps/android",
  },
  {
    id: "cross",
    title: "Cross-platform apps",
    short: "Flutter · React Native",
    detail:
      "One codebase for iOS and Android when speed to market and budget matter — without giving up a premium, platform-aware feel.",
    href: "/mobile-apps/process",
  },
  {
    id: "design",
    title: "UI / UX & prototyping",
    short: "Flows · Wireframes · Design systems",
    detail:
      "User journeys, wireframes, high-fidelity screens and clickable prototypes you can test with real people before a line of code.",
    href: "/mobile-apps/process",
  },
  {
    id: "backend",
    title: "Backend, APIs & integrations",
    short: "Auth · Data · Payments · Push",
    detail:
      "Accounts, databases, payments, notifications, maps and third-party APIs — the connected services that make an app genuinely useful.",
    href: "/mobile-apps/process",
  },
  {
    id: "launch",
    title: "Launch, care & growth",
    short: "App Store · Google Play · Updates",
    detail:
      "Store listings, review guidelines, release management, crash monitoring, OS updates and new features after launch.",
    href: "/mobile-apps/process",
  },
];

/** Steps for the sticky phone showcase on the landing page. */
export const showcaseSteps = [
  {
    screen: "finance" as const,
    kicker: "Design",
    title: "Interfaces that feel effortless",
    detail:
      "Clear hierarchy, generous touch targets and motion that explains what just happened. Every screen is designed for one-handed use on a real phone.",
  },
  {
    screen: "commerce" as const,
    kicker: "Engineering",
    title: "Native speed, smooth at 60–120 fps",
    detail:
      "Lists that never stutter, images that load instantly and transitions that keep up with your thumb — on flagship and budget devices alike.",
  },
  {
    screen: "health" as const,
    kicker: "Connected",
    title: "Data, sync & notifications done right",
    detail:
      "Secure sign-in, offline-first data, real-time sync and push notifications that bring people back for the right reasons.",
  },
  {
    screen: "booking" as const,
    kicker: "Launch",
    title: "Store-ready, review-ready, future-ready",
    detail:
      "App Store and Google Play submission handled end to end, followed by monitoring, updates and a roadmap for what comes next.",
  },
];

export type ScreenName = (typeof showcaseSteps)[number]["screen"];

export const appCategories = [
  { title: "Fintech & wallets", detail: "Balances, transfers, cards and secure payments." },
  { title: "E-commerce", detail: "Catalogues, carts, checkout and order tracking." },
  { title: "Booking & services", detail: "Scheduling, reservations and on-demand services." },
  { title: "Health & fitness", detail: "Activity, habits, tracking and wellbeing." },
  { title: "Education", detail: "Courses, quizzes, progress and video learning." },
  { title: "Business & internal tools", detail: "Field teams, inspections, CRM and dashboards." },
  { title: "Community & social", detail: "Profiles, feeds, messaging and matching." },
  { title: "Media & content", detail: "Video, audio, articles and subscriptions." },
];

export const mobileProcess = [
  {
    step: "01",
    title: "Discovery call",
    duration: "Day 1",
    detail:
      "We talk about your idea, your users, your goals and your budget. I ask the hard questions early so we build the right thing.",
    output: "A shared understanding and a recommended platform approach.",
  },
  {
    step: "02",
    title: "Product strategy & scope",
    duration: "Week 1",
    detail:
      "We define the core user journeys and the smallest valuable first release (MVP), then prioritise features into a clear roadmap.",
    output: "Feature list, user flows, timeline and fixed-scope estimate.",
  },
  {
    step: "03",
    title: "UX wireframes",
    duration: "Week 1–2",
    detail:
      "Low-fidelity screens map every step of the experience. It's fast and cheap to change direction here — so we iterate freely.",
    output: "Clickable wireframe prototype.",
  },
  {
    step: "04",
    title: "UI design & design system",
    duration: "Week 2–3",
    detail:
      "High-fidelity screens in your brand, following Apple Human Interface Guidelines and Material Design 3, with a reusable component library.",
    output: "Pixel-perfect screens, prototype and design system.",
  },
  {
    step: "05",
    title: "Development sprints",
    duration: "Weekly",
    detail:
      "The app is built in short sprints. Every week you install a fresh build on your own phone through TestFlight or Google Play internal testing.",
    output: "Working builds every week and a transparent progress board.",
  },
  {
    step: "06",
    title: "Backend & integrations",
    duration: "In parallel",
    detail:
      "Authentication, database, APIs, payments, push notifications, analytics and admin tools are connected and secured.",
    output: "A connected, production-ready app.",
  },
  {
    step: "07",
    title: "Quality assurance",
    duration: "Continuous",
    detail:
      "Testing on real iPhones and Android devices of different sizes and OS versions, plus performance, accessibility and edge-case checks.",
    output: "A stable, crash-free release candidate.",
  },
  {
    step: "08",
    title: "Store launch",
    duration: "Launch week",
    detail:
      "Screenshots, descriptions, privacy labels and submission to the App Store and Google Play — including handling review feedback.",
    output: "Your app live in both stores.",
  },
  {
    step: "09",
    title: "Care, updates & growth",
    duration: "Ongoing",
    detail:
      "Crash monitoring, OS-update compatibility, analytics reviews and new features driven by what real users actually do.",
    output: "A healthy app that keeps improving.",
  },
];

export const iosFeatures = [
  { title: "SwiftUI & UIKit", detail: "Modern declarative UI with SwiftUI, and UIKit where fine-grained control is needed." },
  { title: "Face ID & Keychain", detail: "Secure biometric sign-in and encrypted credential storage." },
  { title: "Apple Pay & StoreKit", detail: "One-tap payments, subscriptions and in-app purchases." },
  { title: "Widgets & Live Activities", detail: "Home-screen widgets, Lock Screen and Dynamic Island updates." },
  { title: "Push & background tasks", detail: "Timely notifications and background refresh that respect battery life." },
  { title: "iPad, Apple Watch & more", detail: "Adaptive layouts for iPad and companion experiences across Apple devices." },
  { title: "HealthKit, MapKit, ARKit", detail: "Deep integration with Apple frameworks when your product needs them." },
  { title: "TestFlight & App Store", detail: "Beta testing, App Store Connect setup and review-ready submissions." },
];

export const androidFeatures = [
  { title: "Kotlin & Jetpack Compose", detail: "Modern, concise Kotlin with Compose for fast, consistent UI." },
  { title: "Material Design 3", detail: "Dynamic colour, adaptive components and native Android patterns." },
  { title: "Device coverage", detail: "Tested across screen sizes, densities, foldables and Android versions." },
  { title: "Google Pay & Billing", detail: "Secure payments, subscriptions and in-app products." },
  { title: "Firebase & FCM", detail: "Authentication, Firestore, Crashlytics and Firebase Cloud Messaging." },
  { title: "Maps & location", detail: "Google Maps, geofencing and location-aware experiences." },
  { title: "Offline-first with Room", detail: "Local databases and sync so the app works without signal." },
  { title: "Google Play launch", detail: "Play Console setup, staged rollouts and policy-compliant releases." },
];

export const mobilePrinciples = [
  {
    title: "Native feel, always",
    detail: "Platform conventions, gestures and haptics that make the app feel like it belongs on the device.",
  },
  {
    title: "Performance is a feature",
    detail: "Fast launches, smooth scrolling and careful memory use — because slow apps get deleted.",
  },
  {
    title: "Security by default",
    detail: "Encrypted storage, secure APIs and privacy-respecting data handling from day one.",
  },
  {
    title: "Accessible to everyone",
    detail: "Dynamic Type, VoiceOver and TalkBack support, contrast and touch targets checked.",
  },
  {
    title: "You own everything",
    detail: "Source code, design files, store accounts and credentials are yours — no lock-in.",
  },
  {
    title: "Clear communication",
    detail: "Weekly builds, honest progress updates and a single point of contact throughout.",
  },
];

export const mobileFaqs = [
  {
    q: "Should I build for iOS, Android or both?",
    a: "It depends on your audience and budget. In Saudi Arabia and the GCC, iPhone usage is high among premium audiences, while Android dominates in many other markets. I'll recommend native or cross-platform based on your users, features and timeline.",
  },
  {
    q: "How long does it take to build an app?",
    a: "A focused MVP typically takes 8–14 weeks from design to store launch. Larger products are delivered in phases so you can launch early and grow.",
  },
  {
    q: "Native or cross-platform — which is better?",
    a: "Native (Swift / Kotlin) gives the best performance and platform integration. Cross-platform (Flutter / React Native) shares one codebase and can reduce cost and time. Both can deliver a premium result; the choice depends on your product.",
  },
  {
    q: "Will I own the source code?",
    a: "Yes. You own the code, designs and store listings. Everything is delivered in your own repositories and developer accounts.",
  },
  {
    q: "Can you help after launch?",
    a: "Absolutely. I offer ongoing care plans covering OS updates, bug fixes, monitoring and new features.",
  },
  {
    q: "Do you work with clients outside Saudi Arabia?",
    a: "Yes — I work remotely with clients across the GCC, India and worldwide, with calls scheduled around your time zone.",
  },
];
