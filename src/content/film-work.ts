/**
 * Film & post-production portfolio content for /film and its sub-pages.
 * Videos are streamed from Cloudinary; posters and silent previews are
 * generated on the fly from the same source files with URL transformations.
 */

const CLOUD = "https://res.cloudinary.com/m3uplsec/video/upload";

export type FilmCategory =
  | "Corporate & brand"
  | "Educational & documentary"
  | "Events & CSR"
  | "Titles & motion";

export type FilmProject = {
  slug: string;
  title: string;
  client: string;
  category: FilmCategory;
  location: string;
  /** Cloudinary public id including version, without extension. */
  video: string;
  /** Runtime in seconds. */
  duration: number;
  /** Second used for the poster frame. */
  posterAt: number;
  /** Start second of the silent hover / hero preview. */
  previewAt: number;
  role: string;
  logline: string;
  aboutClient: string[];
  brief: string;
  approach: string[];
  highlights: string[];
  deliverables: string[];
};

export const filmProfile = {
  name: "M. Imran Abid",
  short: "Imran",
  roles: ["Cinematographer", "Video editor", "Director"],
  headline: "Cinematic films for brands, institutions & stories.",
  intro:
    "I plan, shoot and finish films for organisations that need their work understood — from national geoparks and university research to facility-management giants and industrial automation. One person accountable for the image from the first call to the final master.",
  regions: "Saudi Arabia · GCC · India",
};

export const filmProjects: FilmProject[] = [
  {
    slug: "salma-geopark-kfupm",
    title: "Salma Geopark — KFUPM Edition",
    client: "King Fahd University of Petroleum & Minerals (KFUPM)",
    category: "Educational & documentary",
    location: "Salma Geopark, Ḥaʼil · Dhahran, Saudi Arabia",
    video: "v1795714286/KFUPM_SALMA_Educational_Video_KFUPM_Edition_1",
    duration: 272,
    posterAt: 6,
    previewAt: 4,
    role: "Cinematography · Interviews · Editing · Colour · Subtitles",
    logline:
      "Researchers from KFUPM open the field notebook on one of Saudi Arabia’s first UNESCO Global Geoparks.",
    aboutClient: [
      "Salma Geopark, in the Ḥaʼil region of northern Saudi Arabia, is a landscape of volcanic fields, granite mountains, desert valleys and ancient settlements. In April 2025 it was designated — together with the North Riyadh Geopark around Thadiq — as one of the first two UNESCO Global Geoparks in the Kingdom.",
      "KFUPM, founded in Dhahran in 1963, is among the most respected science and engineering universities in the Arab world. Its Research & Innovation teams have studied Salma’s geology, flora and fauna, providing the scientific foundation behind the geopark story.",
    ],
    brief:
      "Present KFUPM’s scientific contribution to Salma Geopark in a film that works for academic audiences, decision-makers and the public alike — rigorous enough for scientists, cinematic enough to be watched to the end.",
    approach: [
      "Combined sweeping aerial and ground landscape cinematography with seated interviews of KFUPM researchers, filmed in their own laboratories and offices for authenticity.",
      "Built the edit around the survey disciplines — geology, ecology and biodiversity — so each expert voice introduces a chapter of the landscape.",
      "Designed lower-thirds that identify every researcher, discipline and survey, with bilingual Arabic and English subtitles throughout.",
      "Graded the landscape for warmth and depth while keeping interviews natural and true to skin tone.",
    ],
    highlights: [
      "Showcases one of the Kingdom’s first UNESCO Global Geoparks",
      "Expert interviews with KFUPM research scientists",
      "Fully bilingual Arabic / English delivery",
    ],
    deliverables: [
      "4.5-minute educational film (1080p)",
      "Bilingual subtitles",
      "Branded lower-thirds and titles",
    ],
  },
  {
    slug: "shapoorji-pallonji-profile",
    title: "Shapoorji Pallonji — Corporate Profile",
    client: "Shapoorji Pallonji (Saudi Arabia)",
    category: "Corporate & brand",
    location: "Saudi Arabia",
    video: "v1795714289/Shapoorji_Profile_V3.0",
    duration: 238,
    posterAt: 107,
    previewAt: 100,
    role: "Cinematography · Editing · Motion graphics · Colour",
    logline:
      "A flagship profile for a 160-year-old engineering group and its facility-management operation in the Kingdom.",
    aboutClient: [
      "Founded in 1865, the Shapoorji Pallonji Group is one of India’s oldest and largest engineering and construction conglomerates, with tens of thousands of employees and operations across dozens of countries.",
      "In Saudi Arabia the group is classified as a large-scale contractor and has delivered landmark projects — including the Saudi Electricity Company headquarters, SABIC’s main building in Jubail, ROSHN community infrastructure and work associated with NEOM — alongside integrated facility-management services for major commercial and residential portfolios.",
    ],
    brief:
      "Communicate the scale, discipline and technology behind Shapoorji Pallonji’s operations in the Kingdom to prospective clients, partners and tender committees.",
    approach: [
      "Opened on aerial infrastructure to set the scale before moving inside the operation — control rooms, plant rooms and maintenance teams at work.",
      "Filmed technicians and engineers in real working conditions, following site HSE rules, so the profile shows the actual people behind the service.",
      "Integrated screen-recorded software and animated callouts to explain digital maintenance workflows without slowing the narrative.",
      "Balanced a confident corporate pace with clear, readable on-screen information.",
    ],
    highlights: [
      "Group heritage dating back to 1865",
      "Real crews filmed on live facilities",
      "Technology and people presented in one narrative",
    ],
    deliverables: [
      "4-minute corporate profile (1080p)",
      "Animated information graphics",
      "Versions for presentations and online use",
    ],
  },
  {
    slug: "shapoorji-cafm",
    title: "Shapoorji Pallonji — CAFM Management System",
    client: "Shapoorji Pallonji (Saudi Arabia)",
    category: "Corporate & brand",
    location: "Saudi Arabia",
    video: "v1795714294/Shapoorji_Pallonji_CAFM_FIN_NW",
    duration: 169,
    posterAt: 42,
    previewAt: 40,
    role: "Cinematography · Editing · UI animation · Colour",
    logline:
      "Explaining Computer-Aided Facility Management — from a help-desk ticket to a QR-scanned asset — in under three minutes.",
    aboutClient: [
      "Shapoorji Pallonji’s facility-management operation in Saudi Arabia maintains large commercial, residential and institutional assets. Its Computer-Aided Facility Management (CAFM) platform connects the help desk, field technicians and clients in real time.",
      "For a contractor operating at this scale, being able to show how every work order is logged, tracked and closed is a real commercial advantage in tenders and client reviews.",
    ],
    brief:
      "Turn a complex software workflow into a clear, confident film that demonstrates CAFM in action to clients and partners.",
    approach: [
      "Scripted the film around one complete job — request, dispatch, on-site QR asset scan, completion and client update — so viewers follow a story rather than a feature list.",
      "Filmed help-desk operators, field technicians and client representatives in real offices and plant rooms.",
      "Composited phone and tablet interfaces into the live-action frames, with animated guide lines linking screen actions to physical assets.",
      "Opened with a cinematic night-city title sequence to frame CAFM as a city-scale operation.",
    ],
    highlights: [
      "Complex software explained through one real job",
      "Device-screen compositing and motion tracking",
      "Built for tenders, client onboarding and training",
    ],
    deliverables: [
      "2:49 explainer film (1080p)",
      "Animated UI inserts",
      "Title sequence",
    ],
  },
  {
    slug: "shapoorji-promotional",
    title: "Shapoorji Pallonji — Company Profile (Promotional)",
    client: "Shapoorji Pallonji (Saudi Arabia)",
    category: "Corporate & brand",
    location: "Saudi Arabia",
    video: "v1795714282/Shapoorji_Custom_by_Siraj_Promotional_v.1.0",
    duration: 126,
    posterAt: 81,
    previewAt: 76,
    role: "Cinematography · Editing · Motion graphics",
    logline:
      "A fast, promotional cut of the integrated facility-management offer — offices, mobile tools and preventive maintenance.",
    aboutClient: [
      "Alongside construction, Shapoorji Pallonji provides integrated facility management (IFM) in the Kingdom — planned preventive maintenance, mobile work-order tools and specialist services such as water solutions.",
      "This promotional edition was designed for events, social channels and quick client introductions where attention is short.",
    ],
    brief:
      "Create a shorter, more energetic companion to the main profile that can introduce the IFM offer in around two minutes.",
    approach: [
      "Re-structured footage into service chapters — offices, IFM Mobile, Planned Preventive Maintenance and water solutions — each with a crisp title card.",
      "Cut to a rhythmic music bed with dynamic transitions while keeping each service legible.",
      "Captured additional office and maintenance coverage to give the promotional cut its own identity.",
    ],
    highlights: [
      "Two-minute format for events and social media",
      "Clear service chapters",
      "Consistent look with the flagship profile",
    ],
    deliverables: ["2-minute promotional film (1080p)", "Service title cards"],
  },
  {
    slug: "sabic-parking-automation",
    title: "SABIC — Parking Automation",
    client: "SABIC",
    category: "Corporate & brand",
    location: "Saudi Arabia",
    video: "v1795714248/Sabic_Parking_4k_59_fps_UHD",
    duration: 70,
    posterAt: 31,
    previewAt: 14,
    role: "Cinematography (4K 59.94p) · Editing · Colour",
    logline:
      "A smooth, high-frame-rate showcase of smart parking guidance at one of the world’s leading chemical companies.",
    aboutClient: [
      "SABIC (Saudi Basic Industries Corporation), headquartered in Riyadh, is one of the world’s largest diversified chemical companies, with manufacturing and research operations around the globe. Saudi Aramco holds a 70% stake in the company.",
      "SABIC’s facilities use modern building technology — including automated parking guidance with bay sensors, entry control and find-your-car kiosks — to manage thousands of daily arrivals.",
    ],
    brief:
      "Show how the parking automation system works for drivers and operators, with the polish expected of a SABIC facility.",
    approach: [
      "Shot in 4K at 59.94 fps for buttery motion on vehicles, barriers and guidance signage, delivered as a UHD-sourced master.",
      "Followed the driver journey — entry, guided bay finding, the find-your-car kiosk — and the operator view from the control room.",
      "Used slow, stabilised camera moves and a clean, cool grade that matches the building’s architecture.",
    ],
    highlights: [
      "4K 59.94p acquisition",
      "Driver and operator perspectives in one film",
      "Corporate-grade finish for a global brand",
    ],
    deliverables: ["70-second showcase film", "High-frame-rate master"],
  },
  {
    slug: "thadiq-educational",
    title: "Thadiq — North Riyadh Geopark Educational Film",
    client: "North Riyadh Geopark (Thadiq)",
    category: "Educational & documentary",
    location: "Thadiq Governorate, Riyadh Region, Saudi Arabia",
    video: "v1795714294/Thadiq_educational_video",
    duration: 215,
    posterAt: 96,
    previewAt: 92,
    role: "Cinematography · Aerial · Editing · Colour",
    logline:
      "Reading the rocks of Thadiq — an educational journey through the landscape of a UNESCO Global Geopark.",
    aboutClient: [
      "The North Riyadh Geopark around Thadiq, north-west of Riyadh, is known for its dramatic escarpments, mesas, dune fields and fossil-rich sedimentary layers that record hundreds of millions of years of Arabian geological history.",
      "In April 2025, it and Salma Geopark became the first UNESCO Global Geoparks in Saudi Arabia — international recognition for heritage of global significance and for the communities who protect it.",
    ],
    brief:
      "Create an educational film that helps students, visitors and the public understand what makes Thadiq’s landscape geologically important.",
    approach: [
      "Mapped the film to a visitor’s path — dunes, escarpments, flat-topped mesas — so geology is explained in the place it can be seen.",
      "Filmed field geologists at work on site to bring a human scale to the vast terrain.",
      "Combined drone and ground cinematography at golden hour to reveal texture and layering in the rock.",
      "Paced the edit for learning: clear narration beats, on-screen facts and room for the landscape to breathe.",
    ],
    highlights: [
      "One of Saudi Arabia’s first UNESCO Global Geoparks",
      "Aerial and on-the-ground field cinematography",
      "Designed for education and public outreach",
    ],
    deliverables: ["3.5-minute educational film (1080p)", "On-screen graphics"],
  },
  {
    slug: "thadiq-salma-cinematic",
    title: "Thadiq & Salma — A Cinematic Portrait",
    client: "Saudi Geoparks — North Riyadh & Salma",
    category: "Educational & documentary",
    location: "Thadiq & Ḥaʼil, Saudi Arabia",
    video: "v1795714288/Thandiq_and_Salma_V3_Opic",
    duration: 176,
    posterAt: 79,
    previewAt: 70,
    role: "Direction · Cinematography · Editing · Monochrome grade",
    logline:
      "Sixty million years of volcanic history, told in black and white.",
    aboutClient: [
      "Saudi Arabia’s two UNESCO Global Geoparks tell complementary stories. North Riyadh (Thadiq) is shaped by sedimentary cliffs and dunes; Salma, in Ḥaʼil, by Cenozoic volcanic fields and granite massifs — alongside mud-brick villages and palm oases that show how people have lived with this land for generations.",
      "Together they are central to the Kingdom’s ambition to grow sustainable geotourism and protect natural heritage.",
    ],
    brief:
      "Create an emotional, high-end companion piece that presents both geoparks as world-class destinations, beyond the classroom.",
    approach: [
      "Chose a striking monochrome grade to emphasise form, texture and time — volcanic fields, sandstone towers and old villages rendered like fine-art photography.",
      "Used slow aerial reveals and minimal on-screen geological data (age, formation) to let the images lead.",
      "Built the soundtrack and pacing to feel like a feature-film opening rather than a corporate video.",
    ],
    highlights: [
      "Fine-art monochrome treatment",
      "Two UNESCO Global Geoparks in one story",
      "Built for festivals, exhibitions and tourism",
    ],
    deliverables: ["3-minute cinematic film (1080p)", "Exhibition master"],
  },
  {
    slug: "lamprell-csr",
    title: "Lamprell — “Spreading Hope, One Box at a Time”",
    client: "Lamprell",
    category: "Events & CSR",
    location: "Al Khobar, Saudi Arabia · 25 February 2025",
    video: "v1795714261/Lamprell_Video_as_Creative",
    duration: 82,
    posterAt: 36,
    previewAt: 30,
    role: "Event cinematography · Editing · Colour",
    logline:
      "An essential food-supplies distribution drive, captured with dignity and warmth.",
    aboutClient: [
      "Lamprell is a Gulf-based energy and marine fabrication contractor with more than four decades of history in the region. It is a partner in International Maritime Industries at Ras Al-Khair, one of the largest maritime yards in the Middle East.",
      "Under its theme “Powering Communities”, Lamprell organised an essential food-supplies distribution event in Al Khobar in February 2025.",
    ],
    brief:
      "Document the CSR event in a way that honours the volunteers and recipients, and that Lamprell can share internally and publicly.",
    approach: [
      "Worked discreetly and respectfully around volunteers and beneficiaries, focusing on hands, preparation and teamwork.",
      "Used a restrained black-and-white grade to keep the story about people, not branding.",
      "Delivered a short, shareable edit with clean title cards and the “Powering Communities” sign-off.",
    ],
    highlights: [
      "Respectful, people-first event coverage",
      "Fast turnaround for internal and social sharing",
      "Elegant monochrome storytelling",
    ],
    deliverables: ["80-second CSR film (1080p)", "Social-ready version"],
  },
  {
    slug: "north-diamond-profile",
    title: "North Diamond — Company Profile",
    client: "North Diamond Contracting Company",
    category: "Corporate & brand",
    location: "Saudi Arabia",
    video: "v1795714268/North_Diamond_Profile_Video",
    duration: 119,
    posterAt: 77,
    previewAt: 54,
    role: "Editing · Motion graphics · Arabic subtitles",
    logline:
      "A bold, service-by-service profile for a Saudi contracting and facility-services company.",
    aboutClient: [
      "North Diamond Contracting Company, established in Saudi Arabia in 1432 AH (around 2011), works across infrastructure, building construction, operation and maintenance — from roads, water and sewage networks to facility and soft services.",
      "The company operates in a competitive market where clear communication of capability helps win public and private contracts.",
    ],
    brief:
      "Present a wide range of services clearly and confidently in a two-minute profile suitable for clients and tender submissions.",
    approach: [
      "Structured the film into service chapters with bold kinetic titles — “Our Services”, “Soft Services”, security and maintenance.",
      "Paired imagery with Arabic subtitles to serve local stakeholders.",
      "Kept a premium, modern look through a consistent grade and typography system.",
    ],
    highlights: [
      "Clear service-by-service structure",
      "Bold kinetic typography",
      "Arabic-language support",
    ],
    deliverables: ["2-minute profile (1080p)", "Typography and title system"],
  },
  {
    slug: "abridge-consulting",
    title: "Abridge Consulting — Brand Film",
    client: "Abridge Consulting",
    category: "Corporate & brand",
    location: "India",
    video: "v1795714281/Abridge_Consultants",
    duration: 116,
    posterAt: 9,
    previewAt: 4,
    role: "Editing · Motion graphics · Sound",
    logline:
      "Putting people at the centre of an HR consultancy’s story.",
    aboutClient: [
      "Abridge Consulting is an Indian HR and workforce consultancy helping organisations with recruitment, people management, training and development.",
      "For a people business, the brand film needed to feel human and contemporary rather than corporate and distant.",
    ],
    brief:
      "Create a brand film that explains Abridge’s services and positions it as a modern partner for growing organisations.",
    approach: [
      "Built a fast, optimistic narrative around people at work — offices, industry, technology and the field.",
      "Integrated the Abridge identity subtly throughout so the brand is always present but never intrusive.",
      "Designed music and sound to give the film momentum.",
    ],
    highlights: [
      "Human-centred brand storytelling",
      "Contemporary pacing and sound",
      "Consistent brand integration",
    ],
    deliverables: ["2-minute brand film (1080p)", "Website and social edits"],
  },
  {
    slug: "alone-title-sequence",
    title: "Alone — Short Film Title Sequence",
    client: "Polymarph Media Production Studios",
    category: "Titles & motion",
    location: "Short film",
    video: "v1795714252/Alone_Short_Film_Title",
    duration: 38,
    posterAt: 28,
    previewAt: 20,
    role: "Director / Story · Cinematography · Sound FX",
    logline:
      "A dark, sculptural opening title for an original short film.",
    aboutClient: [
      "“Alone” is an original short film from Polymarph Media Production Studios, written and directed by M. Imran Abid.",
      "The title sequence sets the psychological tone of the film before a single line of dialogue is spoken.",
    ],
    brief:
      "Design an opening title that feels like the beginning of a feature film — tense, tactile and memorable.",
    approach: [
      "Lit sculptural forms in deep shadow with slow, macro-style camera moves so texture becomes the story.",
      "Set credits in fine, widely-tracked type that floats in negative space.",
      "Designed the sound effects to build unease and lead into the first scene.",
    ],
    highlights: [
      "Original narrative work",
      "Feature-film title craft",
      "Custom sound design",
    ],
    deliverables: ["38-second title sequence (1080p)"],
  },
  {
    slug: "polymarph-logo-reveal",
    title: "Polymarph — Logo Reveal",
    client: "Polymarph Media",
    category: "Titles & motion",
    location: "Hyderabad, India",
    video: "v1795714250/Polymarph_Logo",
    duration: 9,
    posterAt: 6,
    previewAt: 0,
    role: "3D motion design · Lighting · Sound",
    logline: "Nine seconds of brushed metal and light for a film studio’s ident.",
    aboutClient: [
      "Polymarph Media is a Hyderabad film and media production studio working across brand films, events, documentaries and post-production.",
      "Its ident plays before every film the studio delivers, so it had to look as premium as the work that follows.",
    ],
    brief:
      "Create a short, cinematic logo reveal that can open any Polymarph production.",
    approach: [
      "Modelled the mark in 3D with a brushed-metal material and lit it with sweeping highlights.",
      "Timed the reveal to a custom sound hit so the ident lands in under ten seconds.",
    ],
    highlights: ["3D metallic logo animation", "Under ten seconds", "Custom sound hit"],
    deliverables: ["9-second ident (1080p)", "Alpha / dark-background versions"],
  },
];

export const filmCategories: FilmCategory[] = [
  "Corporate & brand",
  "Educational & documentary",
  "Events & CSR",
  "Titles & motion",
];

export const featuredSlugs = [
  "salma-geopark-kfupm",
  "shapoorji-pallonji-profile",
  "sabic-parking-automation",
];

/** Clips stitched client-side into the hero showreel. */
export const reelClips = [
  { slug: "thadiq-salma-cinematic", at: 70, label: "Thadiq & Salma" },
  { slug: "shapoorji-cafm", at: 40, label: "Shapoorji Pallonji · CAFM" },
  { slug: "salma-geopark-kfupm", at: 4, label: "Salma Geopark · KFUPM" },
  { slug: "sabic-parking-automation", at: 14, label: "SABIC · Parking Automation" },
  { slug: "thadiq-educational", at: 92, label: "Thadiq Geopark" },
  { slug: "alone-title-sequence", at: 20, label: "Alone · Title sequence" },
];

export const clientNames = [
  "SABIC",
  "Shapoorji Pallonji",
  "KFUPM",
  "Lamprell",
  "North Riyadh Geopark",
  "Salma Geopark",
  "North Diamond",
  "Abridge Consulting",
  "Polymarph Media",
];

/* ---------- URL helpers ---------- */
export const videoUrl = (id: string) => `${CLOUD}/${id}.mp4`;
export const posterUrl = (id: string, at: number, width = 1280) =>
  `${CLOUD}/so_${at},w_${width},q_auto,f_auto/${id}.jpg`;
export const previewUrl = (id: string, at: number, seconds = 6, width = 960) =>
  `${CLOUD}/so_${at},du_${seconds},w_${width},q_auto:low,ac_none,vc_h264/${id}.mp4`;

export const formatRuntime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, "0")}`;

export const getProject = (slug: string) =>
  filmProjects.find((p) => p.slug === slug);

/* ---------- Services: cinematography ---------- */
export const cinematographyServices = [
  {
    id: "corporate",
    title: "Corporate & brand films",
    image: "/images/film/cine-corporate.jpg",
    alt: "Cinema camera on a tripod filming an executive interview in a glass-walled office at dusk",
    lead: "Company profiles, leadership interviews, product and service films that win trust in boardrooms and tenders.",
    points: [
      "Interview lighting that flatters people and respects the brand palette",
      "Multi-camera setups for natural, confident executive conversations",
      "Messaging workshops so every shot supports a clear business story",
      "Versions for websites, events, LinkedIn and tender submissions",
    ],
  },
  {
    id: "industrial",
    title: "Industrial, facility & technology",
    image: "/images/film/cine-industrial.jpg",
    alt: "Cinematographer in hard hat and safety vest filming with a gimbal in an industrial plant at golden hour",
    lead: "Plants, control rooms, construction and automation systems — filmed safely and made to look world-class.",
    points: [
      "HSE-compliant working: inductions, PPE, permits and site escorts",
      "Stabilised gimbal and high-frame-rate capture for machinery and process",
      "Screen and UI capture composited into live action to explain systems",
      "Experience with facility-management, parking automation and engineering clients",
    ],
  },
  {
    id: "documentary",
    title: "Educational & documentary",
    image: "/images/film/cine-aerial.jpg",
    alt: "Cinema drone hovering above a desert highway with a city skyline at golden hour",
    lead: "Research, heritage and public-education films — like the KFUPM and UNESCO geopark projects.",
    points: [
      "Research-led scripting with subject-matter experts",
      "Aerial cinematography where permitted, combined with grounded field coverage",
      "Interview direction that makes experts sound clear and human",
      "Bilingual Arabic / English subtitles and graphics",
    ],
  },
  {
    id: "narrative",
    title: "Short films & narrative",
    image: "/images/film/cine-shortfilm.jpg",
    alt: "Night film set with a director’s monitor, crew silhouettes, haze and a dolly track",
    lead: "Original stories, title sequences and music-driven pieces where mood and light carry the meaning.",
    points: [
      "Visual language design: shot lists, lenses, framing and lighting plans",
      "Atmosphere through practical light, haze and controlled contrast",
      "Director–cinematographer collaboration from storyboard to grade",
      "Title design and sound effects as part of the storytelling",
    ],
  },
  {
    id: "events",
    title: "Events, CSR & launches",
    image: "/images/film/cine-event.jpg",
    alt: "Camera operator with a shoulder rig filming a corporate gala in a ballroom",
    lead: "Conferences, galas, community drives and launches — captured discreetly, delivered fast.",
    points: [
      "Run-of-show planning so key moments are never missed",
      "Discreet coverage that respects guests, VIPs and beneficiaries",
      "Same-day highlight edits for social media on request",
      "Full-length and highlight versions for internal and public use",
    ],
  },
];

export const onSetPrinciples = [
  {
    title: "Light with intention",
    detail:
      "Every setup starts with where the light comes from and what it says. Soft, motivated light for people; contrast and texture for places and machines.",
  },
  {
    title: "Composition that guides the eye",
    detail:
      "Lens choice, height and movement are decided by the story beat — wide to establish scale, close to build trust, movement only when it adds meaning.",
  },
  {
    title: "Sound is half the picture",
    detail:
      "Clean dialogue is recorded on dedicated microphones, with room tone and ambience captured on location for the final mix.",
  },
  {
    title: "Coverage for the edit",
    detail:
      "Shooting with the edit in mind: establishing shots, details, cutaways and transitions so the final film flows and can be re-versioned.",
  },
  {
    title: "Safe, respectful, prepared",
    detail:
      "Site inductions, permits, privacy and cultural sensitivity are planned before the shoot — especially in industrial, government and community settings.",
  },
  {
    title: "Data handled like gold",
    detail:
      "Footage is backed up on location to multiple drives before cards are reformatted. Nothing leaves set with a single copy.",
  },
];

/* ---------- Post-production process ---------- */
export const editingProcess = [
  {
    step: "01",
    title: "Ingest, backup & organise",
    detail:
      "All camera media is copied with checksum verification and kept in at least three copies on two kinds of storage, one off-site. Clips are renamed, synced with external audio and organised into bins by scene, location and speaker.",
    outcome: "Zero risk of lost footage and a project anyone can navigate.",
  },
  {
    step: "02",
    title: "Logging & selects",
    detail:
      "I watch every take and log the strongest performances, soundbites and visuals. Interviews are transcribed so the story can be built from what people actually said.",
    outcome: "Nothing good is missed; decisions are based on the best material.",
  },
  {
    step: "03",
    title: "Story structure & paper edit",
    detail:
      "Using the transcripts and the brief, I outline the beginning, middle and end — the hook, the key messages and the closing call to action — before cutting a single frame.",
    outcome: "A clear narrative agreed with you before time is spent on detail.",
  },
  {
    step: "04",
    title: "Rough cut",
    detail:
      "The first assembly puts the story in order with temporary music. It’s about structure and message, not polish — the right moment to change direction.",
    outcome: "You see the film’s shape early and can steer it.",
  },
  {
    step: "05",
    title: "Fine cut & pacing",
    detail:
      "I refine timing frame by frame: trimming pauses, matching action, choosing the strongest angles and building rhythm with music so the film holds attention to the end.",
    outcome: "A tight, confident film with no wasted seconds.",
  },
  {
    step: "06",
    title: "Colour correction & grading",
    detail:
      "Shots are first balanced for exposure and white balance so they match, then graded to create the mood — warm, clinical, monochrome or cinematic — while keeping skin tones true and brand colours accurate. Scopes are used, not guesswork.",
    outcome: "A consistent, premium look across every shot.",
  },
  {
    step: "07",
    title: "Sound design & mix",
    detail:
      "Dialogue is cleaned of noise and levelled; music is edited to the cut; ambience and effects add depth. The final mix is balanced to broadcast and online loudness standards.",
    outcome: "Crystal-clear voices and sound that feels cinematic.",
  },
  {
    step: "08",
    title: "Motion graphics, titles & subtitles",
    detail:
      "Lower-thirds, animated data, logo reveals and UI animations are designed to your brand guidelines. Subtitles are prepared in English and Arabic and timed for comfortable reading.",
    outcome: "Information that is clear, on-brand and accessible.",
  },
  {
    step: "09",
    title: "Review rounds",
    detail:
      "You receive private, watermarked review links and leave time-coded comments directly on the frame. Each round is tracked so nothing is lost between versions.",
    outcome: "Simple feedback and a predictable path to approval.",
  },
  {
    step: "10",
    title: "Mastering & delivery",
    detail:
      "The approved film is exported as a high-quality master plus versions for every destination — website, YouTube, LinkedIn, Instagram vertical, event screens and presentations — with thumbnails and archived project files.",
    outcome: "The right file for every screen, ready to publish.",
  },
];

export const editingCapabilities = [
  {
    title: "Editing",
    detail: "Corporate profiles, documentaries, interviews, events, short films and social content.",
    image: "/images/film/edit-suite.jpg",
    alt: "Dark editing suite with a multi-track timeline on dual monitors and a cinematic frame on the reference display",
  },
  {
    title: "Colour grading",
    detail: "Shot matching, look development, skin-tone accuracy, log and HDR-sourced footage.",
    image: "/images/film/edit-color.jpg",
    alt: "Colourist’s hands on a trackball grading panel with scopes and a graded frame behind",
  },
  {
    title: "Sound design & mix",
    detail: "Dialogue clean-up, music editing, effects, ambience and loudness-compliant mixes.",
    image: "/images/film/edit-sound.jpg",
    alt: "Studio headphones on a mixing console in front of a monitor showing audio waveforms",
  },
];

export const deliveryFormats = [
  "Master file (ProRes / high-bitrate H.264 or H.265)",
  "16:9 web & YouTube",
  "1:1 and 4:5 social",
  "9:16 vertical for Reels, TikTok & Shorts",
  "Event & LED-screen versions",
  "English & Arabic subtitle files (SRT)",
  "Thumbnails and stills",
  "Archived project for future edits",
];

export const projectStages = [
  {
    title: "Discover",
    detail: "A call to understand your audience, message, deadline and budget.",
  },
  {
    title: "Pre-production",
    detail: "Concept, script, shot list, locations, permits and schedule.",
  },
  {
    title: "Production",
    detail: "Filming with professional camera, lighting, sound and aerial gear.",
  },
  {
    title: "Post-production",
    detail: "Editing, colour, sound, motion graphics and subtitles.",
  },
  {
    title: "Delivery",
    detail: "Masters and platform-ready versions, on time.",
  },
];
