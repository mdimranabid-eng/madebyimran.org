/** Film entries remain demo content. Digital projects are owner-supplied live work.
 * Empty media/link fields intentionally render an honest unavailable state.
 * Preview URLs must point to muted clips under 5 MB, hosted on a video CDN.
 */
export type Film = {
  slug: string;
  title: string;
  year: string;
  type: string;
  role: string;
  logline: string;
  synopsis: string;
  image: string;
  alt: string;
  preview: string;
  embed: string;
  credits: { role: string; name: string }[];
  stills: string[];
  festivals: string[];
};
export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  problem: string;
  process: string;
  decisions: string;
  results: string;
  stack: string[];
  technologyNote: string;
  purpose: string;
  audience: string;
  experience: { title: string; detail: string }[];
  implementation: { title: string; detail: string }[];
  value: string[];
  color: string;
  live: string;
  appStore: string;
  playStore: string;
  recording: string;
  screenshots: string[];
};
export const content = {
  name: "Imran",
  brand: "made by imran",
  surname: "[Your full name]",
  tagline: "I tell stories. I build experiences.",
  description:
    "Independent filmmaker and digital designer. Stories you feel. Experiences you use.",
  location: "[Your city] · Working worldwide",
  availability: "Open to thoughtful collaborations",
  email: "Letstalk@madebyimran.org",
  /** Optional public phone / WhatsApp number, e.g. "+966 5x xxx xxxx". Hidden when empty. */
  phone: "",
  /** Optional WhatsApp number in international digits only, e.g. "9665xxxxxxxx". */
  whatsapp: "",
  bio: "I work where storytelling meets craft. Through a lens, I find the human details that make a story stay with you. Through design and code, I turn complex ideas into intuitive digital experiences.",
  approach:
    "Different mediums. The same instinct: make something that matters, and make every detail count.",
  portrait: "/images/coast.jpg",
  socials: [
    { label: "Vimeo", url: "" },
    { label: "Instagram", url: "" },
    { label: "GitHub", url: "" },
    { label: "LinkedIn", url: "" },
  ],
  film: {
    heading: "Stories worth feeling.",
    intro:
      "Films about people, places, and the things that connect us. Independent storytelling, from the first conversation to the final frame.",
    reelEmbed: "",
    preview: "",
    poster: "/images/mountain.jpg",
    posterAlt: "Placeholder cinematic landscape of mountains beneath clouds",
    reelCaption: "A selection of moments · Showreel placeholder",
  },
  digital: {
    heading: "Considered design. Crafted in code.",
    intro:
      "Websites and mobile experiences that feel as good as they work. From the first sketch to the last millisecond.",
    capabilities: [
      {
        title: "Strategy & UI/UX",
        detail:
          "Research, product direction, journeys, prototypes, and design systems.",
      },
      {
        title: "Web development",
        detail:
          "Responsive websites and full-stack applications, built around real needs.",
      },
      {
        title: "Mobile applications",
        detail:
          "Considered iOS and Android experiences, from interface to release.",
      },
      {
        title: "Performance & deployment",
        detail:
          "Fast, accessible experiences. Reliable launches and thoughtful iteration.",
      },
    ],
  },
  mockup: {
    brand: "forma",
    heading: "Room for a slower life.",
    caption: "Objects with intention.",
    collections: ["Living", "Lighting", "Objects"],
    collectionImages: [
      "/images/interior.jpg",
      "/images/desert.jpg",
      "/images/coast.jpg",
    ],
    phoneImage: "/images/coast.jpg",
    phoneBrand: "fieldnotes",
    footer: "Less, but more meaningful.",
    footerAction: "Discover the collection",
    phoneTitle: "Your daily space.",
    phoneSubtitle: "A little more considered.",
    image: "/images/interior.jpg",
    code: 'const experience = craft({\n  intention: true,\n  detail: "everywhere"\n});',
  },
  films: [
    {
      slug: "where-the-earth-breathes",
      title: "Where the earth breathes",
      year: "2026",
      type: "Documentary",
      role: "Director · Cinematographer",
      logline: "A quiet journey into the landscapes that shape us.",
      synopsis:
        "Demo project: an observational documentary following the rhythms of a remote landscape and the people who call it home. This sample synopsis demonstrates how a real film story will be presented. Replace it with your own narrative, runtime, and production context.",
      image: "/images/mountain.jpg",
      alt: "Clouds drifting across a dramatic mountain valley",
      preview: "",
      embed: "",
      credits: [
        { role: "Director / Camera", name: "[Your name]" },
        { role: "Sound / Edit", name: "[Collaborator name]" },
      ],
      stills: ["/images/coast.jpg", "/images/desert.jpg"],
      festivals: [],
    },
    {
      slug: "between-tides",
      title: "Between tides",
      year: "2025",
      type: "Short film",
      role: "Director · Editor",
      logline: "Some things only return when we stop waiting.",
      synopsis:
        "Demo project: a coastal story about distance, memory, and the small rituals of coming home. Replace this fictional treatment with the actual film synopsis.",
      image: "/images/coast.jpg",
      alt: "Rocky coastline meeting a soft blue sea",
      preview: "",
      embed: "",
      credits: [
        { role: "Direction / Edit", name: "[Your name]" },
        { role: "Production", name: "[Production partner]" },
      ],
      stills: ["/images/mountain.jpg", "/images/desert.jpg"],
      festivals: [],
    },
    {
      slug: "a-finer-rhythm",
      title: "A finer rhythm",
      year: "2025",
      type: "Commercial",
      role: "Concept · Direction",
      logline: "An ode to the care behind everyday objects.",
      synopsis:
        "Demo project: a brand film exploring material, light, and the quiet precision of making. Replace with the client brief, creative approach, and final deliverables.",
      image: "/images/interior.jpg",
      alt: "Warm architectural interior with considered furniture",
      preview: "",
      embed: "",
      credits: [
        { role: "Concept / Direction", name: "[Your name]" },
        { role: "Client", name: "[Client name]" },
      ],
      stills: ["/images/interior.jpg", "/images/coast.jpg"],
      festivals: [],
    },
    {
      slug: "after-the-sun",
      title: "After the sun",
      year: "2024",
      type: "Event",
      role: "Cinematographer · Editor",
      logline: "The energy of a place, long after the moment has passed.",
      synopsis:
        "Demo project: a visual diary of an evening gathering, from its first light to its last conversation. Replace this example with your event coverage story.",
      image: "/images/desert.jpg",
      alt: "Sculptural desert dunes in late afternoon light",
      preview: "",
      embed: "",
      credits: [{ role: "Camera / Edit", name: "[Your name]" }],
      stills: ["/images/coast.jpg", "/images/mountain.jpg"],
      festivals: [],
    },
  ] satisfies Film[],
  cases: [
    {
      slug: "polymarph",
      title: "Polymarph",
      category: "Film & media studio",
      year: "",
      description:
        "A cinematic digital home for a Hyderabad film and media production studio.",
      problem:
        "Present a broad production practice through a clear portfolio and service journey.",
      process:
        "Studio positioning, selected work, service discovery and a direct route to an enquiry.",
      decisions:
        "Large editorial typography and an image-led rhythm bring the studio\u2019s filmmaking identity to the web.",
      results:
        "A published digital experience that brings the organisation’s offer, content and key user journeys together. Explore the live project to see the design in context.",
      stack: ["WordPress", "Custom theme", "JavaScript", "GSAP"],
      technologyNote:
        "A custom WordPress theme supports the studio content, with JavaScript and GSAP for cinematic interactions.",
      purpose:
        "Give a film and media production studio a digital presence that communicates its visual craft while helping potential clients understand its services and start a conversation.",
      audience:
        "Brand teams, businesses, agencies and event clients looking for a production partner in Hyderabad and beyond.",
      experience: [
        {
          title: "A distinctive first impression",
          detail:
            "An image-led opening establishes the studio’s filmmaking identity before visitors explore the work. The visual language reflects a production practice rather than a generic corporate catalogue.",
        },
        {
          title: "Find the right service",
          detail:
            "The service structure separates event cinema, brand and product films, documentary and corporate work, aerial cinematography and post-production. Visitors can connect their brief with the relevant offering.",
        },
        {
          title: "Move from interest to enquiry",
          detail:
            "Selected work, studio information and contact links form a straightforward evaluation journey: understand the style, explore the capability and get in touch.",
        },
      ],
      implementation: [
        {
          title: "WordPress & custom theme",
          detail:
            "WordPress supplies the publishing foundation. A custom theme gives the studio control over its presentation instead of forcing the portfolio into a standard page layout.",
        },
        {
          title: "JavaScript & GSAP",
          detail:
            "JavaScript and GSAP support cinematic transitions and scroll interactions. Motion complements the imagery while the underlying navigation and content remain central.",
        },
        {
          title: "Responsive content structure",
          detail:
            "Large images and editorial type are arranged around the viewport. On smaller screens, readable service content and clear contact routes matter more than reproducing a desktop composition.",
        },
      ],
      value: [
        "Position the studio with a distinctive visual identity that reflects its filmmaking craft.",
        "Organise production services so prospective clients can find relevant expertise.",
        "Give visitors a clear route from selected work to an enquiry.",
      ],
      color: "#e6e1da",
      live: "https://polymarph.com/",
      appStore: "",
      playStore: "",
      recording: "",
      screenshots: ["/images/work/polymarph.webp"],
    },
    {
      slug: "utilities-online",
      title: "Free & Easy Convert",
      category: "Browser-based utility platform",
      year: "",
      description:
        "An everyday workspace for converting, compressing and creating files.",
      problem:
        "Make a large collection of file tools easy to find and understand.",
      process:
        "A searchable catalogue brings image, document, video, developer and text tools into one workspace.",
      decisions:
        "Task-focused labels, grouped categories and a clear input-to-output structure keep utility at the centre.",
      results:
        "A published digital experience that brings the organisation’s offer, content and key user journeys together. Explore the live project to see the design in context.",
      stack: ["WordPress", "React", "JavaScript"],
      technologyNote:
        "WordPress provides the publishing foundation, while React powers the interactive file-tool workspace.",
      purpose:
        "Bring everyday file tasks into one coherent online workspace, so people can find a tool, understand what it does and move into the relevant conversion or editing flow.",
      audience:
        "People working with images, documents, video and text, alongside developers who need quick formatting and utility tools.",
      experience: [
        {
          title: "Find a tool without learning the product",
          detail:
            "A searchable directory and recognisable categories let visitors start with the file task they already have in mind. The interface groups related operations instead of presenting a long, undifferentiated list.",
        },
        {
          title: "Understand the operation before uploading",
          detail:
            "Dedicated tool pages name the conversion and explain the input-to-output task. The PNG-to-WebP view, for example, places the file area and settings within a focused workspace.",
        },
        {
          title: "Keep the next task within reach",
          detail:
            "Related categories and a consistent interface make it easier to move from one operation to another without relearning the layout. The public tool journey does not require an account.",
        },
      ],
      implementation: [
        {
          title: "WordPress publishing layer",
          detail:
            "WordPress hosts the site and its surrounding content, providing a familiar publishing and deployment foundation.",
        },
        {
          title: "React application",
          detail:
            "A React application inside the WordPress plugin powers the interactive workspace and tool-specific interfaces. This separates rich product interaction from the site’s publishing layer.",
        },
        {
          title: "JavaScript interaction",
          detail:
            "Client-side interface state connects tool selection, file inputs and settings. Each tool presents controls suited to its operation instead of forcing every task into the same form.",
        },
      ],
      value: [
        "Bring many everyday file tasks into one searchable destination.",
        "Reduce the effort of finding the right tool through task-led categories.",
        "Support repeat use with focused workflows and no mandatory account step on the public tool journey.",
      ],
      color: "#e6e1da",
      live: "https://utilitiesonline.online/",
      appStore: "",
      playStore: "",
      recording: "",
      screenshots: ["/images/work/utilities-online.webp"],
    },
    {
      slug: "audioforge",
      title: "AudioForge",
      category: "Audio tools \u00b7 Web application",
      year: "",
      description:
        "A focused toolkit for converting, trimming, merging and analysing audio.",
      problem:
        "Bring specialist audio tasks into an approachable online experience.",
      process:
        "Tool discovery leads into dedicated workflows for conversion, extraction, compression and editing.",
      decisions:
        "A concise tool hierarchy and format-led navigation help visitors find the right operation quickly.",
      results:
        "A published digital experience that brings the organisation’s offer, content and key user journeys together. Explore the live project to see the design in context.",
      stack: ["WordPress", "React", "JavaScript"],
      technologyNote:
        "A WordPress site integrates a React-based audio toolkit, bringing content and task-focused interfaces together.",
      purpose:
        "Make specialist audio tasks approachable through a focused set of online tools for conversion, extraction, compression, trimming, merging, normalisation and analysis.",
      audience:
        "Creators, editors, podcasters and everyday users who need to prepare audio without navigating a full desktop editing suite.",
      experience: [
        {
          title: "Start with the job to be done",
          detail:
            "The home page presents distinct operations with plain descriptions. Someone who needs to extract audio from video can choose that task directly instead of guessing which general converter to use.",
        },
        {
          title: "Make formats understandable",
          detail:
            "The converter view identifies supported input and output formats and places the working controls in a dedicated tool screen. Clear format naming supports an informed choice.",
        },
        {
          title: "Use a consistent toolkit",
          detail:
            "Related tools share a common product identity and navigation. This helps the visitor move between audio tasks while maintaining a recognisable workspace.",
        },
      ],
      implementation: [
        {
          title: "WordPress site & plugin",
          detail:
            "WordPress provides the site foundation, with the audio toolkit integrated through its plugin structure.",
        },
        {
          title: "React interface",
          detail:
            "The plugin serves a React-based interface for the interactive audio tools. Component-based screens help maintain a consistent layout across different operations.",
        },
        {
          title: "JavaScript workflows",
          detail:
            "JavaScript connects the selected operation, file selection and interface state. The public pages explain each tool’s purpose before a visitor begins processing a file.",
        },
      ],
      value: [
        "Make specialist audio operations approachable for creators and everyday users.",
        "Group related workflows into a coherent product rather than separate disconnected pages.",
        "Help visitors identify the right format and operation before they begin.",
      ],
      color: "#e6e1da",
      live: "https://audioforge.utilitiesonline.online/",
      appStore: "",
      playStore: "",
      recording: "",
      screenshots: ["/images/work/audioforge.webp"],
    },
    {
      slug: "speedtest",
      title: "SpeedTest",
      category: "Network diagnostics \u00b7 Web application",
      year: "",
      description:
        "An internet speed and connection diagnostics experience built around clarity.",
      problem:
        "Present technical connection measurements in a way people can interpret.",
      process:
        "Download, upload and latency measurements sit alongside test history and diagnostic tools.",
      decisions:
        "A prominent test action, readable measurement hierarchy and practical guidance make the interface purposeful.",
      results:
        "A published digital experience that brings the organisation’s offer, content and key user journeys together. Explore the live project to see the design in context.",
      stack: ["WordPress", "JavaScript", "Cloudflare network"],
      technologyNote:
        "A custom WordPress theme and JavaScript interface present measurements from the Cloudflare network.",
      purpose:
        "Help people understand their internet connection by presenting download, upload and latency measurements alongside practical diagnostic tools and guidance.",
      audience:
        "Home internet users, remote workers and people investigating browsing, streaming, upload or response-time issues.",
      experience: [
        {
          title: "Give the test a clear starting point",
          detail:
            "A prominent test action sits beside a readable measurement hierarchy. Labels connect technical terms with familiar activities such as downloads, calls and response time.",
        },
        {
          title: "Make the measurements interpretable",
          detail:
            "Download, upload and ping are separated rather than combined into one unexplained score. Supporting guidance explains how to prepare for a more useful reading.",
        },
        {
          title: "Offer a route into diagnosis",
          detail:
            "History and diagnostic tools extend the experience beyond a single speed reading. The tools view provides a focused interface for exploring connection behaviour.",
        },
      ],
      implementation: [
        {
          title: "Custom WordPress theme",
          detail:
            "The site is delivered through a dedicated WordPress theme, keeping the branded measurement interface distinct from a generic publishing template.",
        },
        {
          title: "JavaScript measurement interface",
          detail:
            "JavaScript manages the test interface, displayed measurements and supporting views. Technical feedback is presented as a usable product experience.",
        },
        {
          title: "Cloudflare network",
          detail:
            "The public interface identifies Cloudflare’s network as the measurement destination. Readings describe the connection and browser at test time, rather than a guaranteed service speed.",
        },
      ],
      value: [
        "Translate technical measurements into readable download, upload and latency information.",
        "Help users decide what to check next through practical connection guidance.",
        "Build a useful branded destination that can support repeat visits.",
      ],
      color: "#e6e1da",
      live: "https://speedtest.utilitiesonline.online/",
      appStore: "",
      playStore: "",
      recording: "",
      screenshots: ["/images/work/speedtest.webp"],
    },
    {
      slug: "abridge-consulting",
      title: "Abridge Consulting",
      category: "HR consulting \u00b7 Business website",
      year: "",
      description:
        "A service-led website for workforce, HR and organisational growth consulting.",
      problem:
        "Make a consulting firm\u2019s expertise and services easy to explore.",
      process:
        "Company information, HR solutions, training and development lead visitors toward a conversation.",
      decisions:
        "Bold typography and clearly separated service content create a direct, business-focused presentation.",
      results:
        "A published digital experience that brings the organisation’s offer, content and key user journeys together. Explore the live project to see the design in context.",
      stack: ["WordPress", "Elementor", "JavaScript"],
      technologyNote:
        "WordPress and Elementor provide a content-managed foundation for the service presentation.",
      purpose:
        "Present an HR consulting firm’s expertise and services clearly, giving organisations a credible starting point for workforce, recruitment and development conversations.",
      audience:
        "Business owners, HR teams and organisations seeking recruitment, people-management or workforce development support.",
      experience: [
        {
          title: "Establish what the business offers",
          detail:
            "The opening presentation makes HR solutions the central message. Strong type and an organised service hierarchy help visitors understand the firm’s area of expertise.",
        },
        {
          title: "Explore services in context",
          detail:
            "A dedicated services page groups the consulting offering into clearer areas. Visitors can connect a workforce need with relevant support instead of relying on a broad company description.",
        },
        {
          title: "Make contact straightforward",
          detail:
            "Company information, service content and enquiry links create a simple path from initial research to a conversation with the consulting team.",
        },
      ],
      implementation: [
        {
          title: "WordPress content management",
          detail:
            "WordPress provides the content-managed foundation for company pages, service information and articles.",
        },
        {
          title: "Elementor page composition",
          detail:
            "Elementor is used for page layouts and presentation. Its visual editing model supports changes to the consulting site’s structured marketing content.",
        },
        {
          title: "JavaScript enhancements",
          detail:
            "Front-end scripts support the site’s interactive presentation and page components. The emphasis remains on a readable, navigable business website.",
        },
      ],
      value: [
        "Present HR expertise through a credible, organised company presence.",
        "Connect workforce challenges with relevant consulting services.",
        "Create a clear enquiry path for organisations evaluating a consulting partner.",
      ],
      color: "#e6e1da",
      live: "https://abridgeconsulting.in/",
      appStore: "",
      playStore: "",
      recording: "",
      screenshots: ["/images/work/abridge-consulting.webp"],
    },
    {
      slug: "kingdom-alliance",
      title: "The Kingdom Alliances",
      category: "Community \u00b7 Matchmaking platform",
      year: "",
      description:
        "A faith-centred platform for intentional connections and Christian matchmaking.",
      problem:
        "Explain a relationship platform\u2019s purpose and guide visitors into its membership journey.",
      process:
        "The public experience introduces profiles, interests and connection flows alongside help and onboarding.",
      decisions:
        "Warm editorial imagery and a clear explanation of the journey establish a considered, welcoming tone.",
      results:
        "A published digital experience that brings the organisation’s offer, content and key user journeys together. Explore the live project to see the design in context.",
      stack: ["React", "Vite", "Firebase", "Tailwind CSS"],
      technologyNote:
        "React and Vite support the application interface, with Firebase services and Tailwind CSS in the confirmed project stack.",
      purpose:
        "Introduce a faith-centred matchmaking platform and explain how people can move from learning about its values into an intentional membership and connection journey.",
      audience:
        "Christian singles considering a relationship platform built around shared faith and intentional connections.",
      experience: [
        {
          title: "Explain the purpose before registration",
          detail:
            "The public site introduces the platform’s faith-led position and community context before presenting a membership action. This gives visitors a basis for deciding whether the service fits their expectations.",
        },
        {
          title: "Make the journey legible",
          detail:
            "The experience explains profiles, interests and connecting in plain stages. Visitors can understand the broad participation model before creating an account.",
        },
        {
          title: "Keep support close to the decision",
          detail:
            "About, FAQ and contact pages support the onboarding journey. Public explanations help people explore the service without needing to enter an authenticated area first.",
        },
      ],
      implementation: [
        {
          title: "React & Vite",
          detail:
            "React supports the component-based application interface, while Vite provides the development and build tooling confirmed in the project’s package manifest.",
        },
        {
          title: "Firebase services",
          detail:
            "Firebase is part of the confirmed application stack for connected platform services. It forms the application service layer alongside the component-based interface.",
        },
        {
          title: "Tailwind CSS",
          detail:
            "Tailwind CSS supports the interface styling and responsive layout system, helping product screens share a consistent visual language.",
        },
      ],
      value: [
        "Communicate the platform\u2019s faith-led purpose before asking visitors to join.",
        "Explain membership and connection steps so people know what to expect.",
        "Bring onboarding, help and community information into one consistent experience.",
      ],
      color: "#e6e1da",
      live: "https://thekingdomalliances.com/",
      appStore: "",
      playStore: "",
      recording: "",
      screenshots: ["/images/work/kingdom-alliance.webp"],
    },
  ] satisfies CaseStudy[],
};
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://madebyimran.org";

/** Captured public pages used by the website carousel; no third-party iframes are loaded. */
export const websitePreviews: Record<
  string,
  { src: string; label: string; url: string }[]
> = {
  polymarph: [
    {
      src: "/images/work/polymarph.webp",
      label: "Home",
      url: "https://polymarph.com/",
    },
    {
      label: "Services",
      url: "https://polymarph.com/services/",
      src: "/images/work/polymarph-detail.webp",
    },
  ],
  "utilities-online": [
    {
      src: "/images/work/utilities-online.webp",
      label: "Home",
      url: "https://utilitiesonline.online/",
    },
    {
      label: "PNG to WebP",
      url: "https://utilitiesonline.online/#/tools/png-to-webp",
      src: "/images/work/utilities-online-detail.webp",
    },
  ],
  audioforge: [
    {
      src: "/images/work/audioforge.webp",
      label: "Home",
      url: "https://audioforge.utilitiesonline.online/",
    },
    {
      label: "Audio Converter",
      url: "https://audioforge.utilitiesonline.online/audio-converter/",
      src: "/images/work/audioforge-detail.webp",
    },
  ],
  speedtest: [
    {
      src: "/images/work/speedtest.webp",
      label: "Home",
      url: "https://speedtest.utilitiesonline.online/",
    },
    {
      label: "Diagnostic tools",
      url: "https://speedtest.utilitiesonline.online/",
      src: "/images/work/speedtest-detail.webp",
    },
  ],
  "abridge-consulting": [
    {
      src: "/images/work/abridge-consulting.webp",
      label: "Home",
      url: "https://abridgeconsulting.in/",
    },
    {
      label: "Our services",
      url: "https://abridgeconsulting.in/our-services/",
      src: "/images/work/abridge-consulting-detail.webp",
    },
  ],
  "kingdom-alliance": [
    {
      src: "/images/work/kingdom-alliance.webp",
      label: "Home",
      url: "https://thekingdomalliances.com/",
    },
    {
      label: "About",
      url: "https://thekingdomalliances.com/about",
      src: "/images/work/kingdom-alliance-detail.webp",
    },
  ],
};

/** Text for the three-discipline landing page. */
export const entryContent = {
  headline: "Filmmaker, media creator and developer",
  choices: [
    {
      title: "Film",
      description: "Documentary & Digital Media",
      href: "/film",
      id: "film",
    },
    {
      title: "Website",
      description: "Development",
      href: "/digital",
      id: "website",
    },
    {
      title: "Mobile App",
      description: "Android & iOS",
      href: "/mobile-apps",
      id: "mobile",
    },
  ],
};
