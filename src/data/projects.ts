import { legacyProjects } from "./legacy-projects";
import { caseStudySections } from "./case-study-sections";
import { stories, type Story } from "./stories";

export type Category = "Web" | "Dashboard" | "Mobile" | "Branding";
export type Shot = { src: string; alt: string; width?: number; height?: number };

export type Project = {
  slug: string;
  title: string;
  /** What was designed, e.g. "Landing page" or "SaaS dashboard". */
  type: string;
  industry: string;
  category: Category;
  /** One line under the card. */
  summary: string;
  /** Description paragraphs on the details page. */
  about: string[];
  services: string[];
  tags: string[];
  live?: string;
  /** Cover image only: the card shows no text on top of it. */
  cover: string;
  /** Full designs shown one under another on the details page (Dribbble style). */
  shots: Shot[];
  /** Long description: what it is, why it was made, who it is for, what is inside. */
  story?: Story;
  /** True for full case studies: the shots are case-study sections shown edge to edge, Behance style. */
  caseStudy?: boolean;
  /** Big image at the top of the details page when it differs from the card cover. */
  hero?: string;
};

const dir = (slug: string) => `/img/work/${slug}`;
const shots = (slug: string, ...alts: string[]): Shot[] => alts.map((alt, i) => ({ src: `${dir(slug)}/shot-${i + 1}.webp`, alt }));

type Entry = Omit<Project, "cover" | "shots"> & { shotAlts: string[] };

const web = ["Landing page", "UI design", "Responsive"];

/** The 35 designs from the Figma "Final Design" page, in showcase order. */
const entries: Entry[] = [
  {
    slug: "techreion",
    title: "Techreion",
    type: "Studio website + CMS",
    industry: "Software, AI & cloud studio",
    category: "Web",
    summary: "A website for a software and AI studio, with a custom admin dashboard to edit every page.",
    about: [
      "Techreion brings design and development together with practical AI and cloud work. The site had to explain four services quickly and still read as one dependable partner.",
      "I designed the full website (Home, Work, About, Process, Services, Blog and Contact) and a custom admin dashboard so the team can update every page on their own.",
    ],
    services: ["UX & UI design", "Admin CMS design", "Developer handoff"],
    tags: ["Agency", "Website", "Live site"],
    live: "https://techreion.com",
    shotAlts: ["Techreion website, full page design"],
  },
  {
    slug: "zeetech-studio",
    title: "ZeeTech Studio",
    type: "Agency website",
    industry: "Digital product studio",
    category: "Web",
    summary: "A studio site that shows how ZeeTech designs and builds digital products people want to use.",
    about: [
      "ZeeTech designs and builds digital products for growing teams. The site needed to show the work, the process and the people in a way that feels warm rather than corporate.",
      "I designed the full landing page, from the bold hero and trusted-by strip to service cards, process steps and testimonials.",
    ],
    services: ["Web design", "UI design", "Responsive layouts"],
    tags: ["Agency", "Website", "Live site"],
    live: "https://zeetech.bd",
    shotAlts: ["ZeeTech Studio website, full page design"],
  },
  {
    slug: "vibora",
    title: "VIBORA",
    type: "Landing page",
    industry: "Padel leagues & live scoring",
    category: "Web",
    summary: "City padel leagues, weekend opens and court-side live scoring, all in one app.",
    about: [
      "VIBORA runs padel leagues and open tournaments with live, point-by-point scoring. The landing page needed the energy of a match night and the clarity of a sign-up page.",
      "A giant wordmark, a live scoreboard, league tables and featured events show the product in action before a player joins.",
    ],
    services: web,
    tags: ["Sports", "Events", "Live scores"],
    shotAlts: ["VIBORA landing page, full design"],
  },
  {
    slug: "duskara",
    title: "Duskara",
    type: "Landing page",
    industry: "Dark-sky retreats",
    category: "Web",
    summary: "Night-sky retreats away from city lights: sleep under a sky the city forgot.",
    about: [
      "Duskara sells small retreats under truly dark skies. The page had to feel calm and cinematic while still answering practical questions about dates, places and what is included.",
      "The design moves from a starry hero into the story, why it works, a retreat carousel, guest stories, FAQ and a booking call to action.",
    ],
    services: web,
    tags: ["Travel", "Hospitality", "Booking"],
    shotAlts: ["Duskara landing page, full design"],
  },
  {
    slug: "verta",
    title: "VERTA",
    type: "Landing page",
    industry: "Mountain trail races",
    category: "Web",
    summary: "Find and run mountain trail races, from the first climb to the finish line.",
    about: [
      "VERTA lists mountain trail races and helps runners pick their next event. The page is built around big landscape imagery and a clear path from browsing to registering.",
      "Sections cover the race calendar, upcoming events, adventures, plans and a final call to action.",
    ],
    services: web,
    tags: ["Sports", "Outdoor", "Events"],
    shotAlts: ["VERTA landing page, full design"],
  },
  {
    slug: "tailo",
    title: "Tailo",
    type: "App landing page",
    industry: "Pet health",
    category: "Web",
    summary: "A pet health app that keeps activity, meds, vaccines and vet chats in one friendly place.",
    about: [
      "Tailo turns everyday pet moments into clear health signals. The landing page explains the app in a friendly, trustworthy way for busy pet owners.",
      "Feature highlights, a how-it-works flow, pricing and a section for vets lead owners towards downloading the app.",
    ],
    services: web,
    tags: ["Pet care", "Health", "Mobile app"],
    shotAlts: ["Tailo landing page, full design"],
  },
  {
    slug: "visitly",
    title: "Visitly",
    type: "SaaS landing page",
    industry: "Home care coordination",
    category: "Web",
    summary: "One calm workspace that keeps care visits covered and caregivers connected.",
    about: [
      "Visitly helps care agencies plan visits, cover call-outs and keep every change in view. The dark landing page presents a serious product with a human tone.",
      "It walks through the platform, how it works and common questions, and links naturally to the Visitly dashboard design.",
    ],
    services: web,
    tags: ["Healthcare", "SaaS", "B2B"],
    shotAlts: ["Visitly landing page, full design"],
  },
  {
    slug: "oxton",
    title: "Oxton",
    type: "SaaS dashboard",
    industry: "Workflow automation",
    category: "Dashboard",
    summary: "A workspace for automations, review queues and everyday operational decisions.",
    about: [
      "Oxton connects inboxes, invoices and approvals into automated workflows. The dashboard has to show what is running, what needs a person and what went wrong, at a glance.",
      "I designed the overview, workflow lists, filters, invoice triage and the modals people use every day.",
    ],
    services: ["Dashboard design", "UX flows", "Design system"],
    tags: ["SaaS", "Automation", "Dashboard"],
    shotAlts: ["Oxton invoice triage", "Oxton workflows with filters", "Oxton overview"],
  },
  {
    slug: "tandem",
    title: "Tandem",
    type: "SaaS dashboard",
    industry: "Team task management",
    category: "Dashboard",
    summary: "Small steps, shared progress: a focused workspace for team tasks.",
    about: [
      "Tandem helps small teams plan and finish work together. The interface keeps tasks, boards and progress calm and readable, even in dark mode.",
      "I designed the overview, my-tasks board, task details and the modals for creating and assigning work.",
    ],
    services: ["Dashboard design", "UX flows", "Dark UI"],
    tags: ["SaaS", "Productivity", "Dashboard"],
    shotAlts: ["Tandem overview", "Tandem task board", "Tandem task details"],
  },
  {
    slug: "jets-tribeca",
    title: "Jets Tribeca",
    type: "Operations dashboard",
    industry: "Private jet charter",
    category: "Dashboard",
    summary: "One back office for charter trips, empty legs, brokers, clients and payments.",
    about: [
      "Jets Tribeca runs private jet charters. The team needed one place to manage trips, operators, brokers, clients and finance instead of spreadsheets.",
      "I designed the reports overview, trip tables and the forms behind daily work: receivables, empty legs, itineraries, operators and follow-ups.",
    ],
    services: ["Dashboard design", "Complex forms", "UX flows"],
    tags: ["Aviation", "CRM", "Dashboard"],
    shotAlts: ["Jets Tribeca reports", "Add receivable", "Add empty leg", "Trip itinerary"],
  },
  {
    slug: "visitly-dashboard",
    title: "Visitly Dashboard",
    type: "SaaS dashboard",
    industry: "Home care coordination",
    category: "Dashboard",
    summary: "Daily visit coverage, caregiver replacements and care notes in one view.",
    about: [
      "The Visitly dashboard is where coordinators start their day: who is visiting whom, which visits need cover and what has changed.",
      "I designed sign-in, the daily overview, visit coverage, replacement suggestions and the review flows behind them.",
    ],
    services: ["Dashboard design", "UX flows", "Design system"],
    tags: ["Healthcare", "SaaS", "Dashboard"],
    shotAlts: ["Visitly sign in", "Visitly daily overview", "Review replacements"],
  },
  {
    slug: "synq",
    title: "SYNQ",
    type: "SaaS landing page",
    industry: "Team collaboration",
    category: "Web",
    summary: "Stop chasing updates: tasks, chats and files in one seamless workspace.",
    about: [
      "SYNQ brings a team's tasks, chats and files into one workspace. The landing page explains the product with real UI, not abstract illustrations.",
      "Sections cover solutions, integrations, features and pricing, each ending with a clear next step.",
    ],
    services: web,
    tags: ["SaaS", "Productivity", "B2B"],
    shotAlts: ["SYNQ landing page, full design"],
  },
  {
    slug: "insightbridge",
    title: "InsightBridge",
    type: "Landing page",
    industry: "Mental wellbeing",
    category: "Web",
    summary: "AI-guided reflection sessions with licensed professional oversight.",
    about: [
      "InsightBridge offers guided reflection sessions supported by AI and overseen by licensed professionals. Trust and privacy had to come through in every section.",
      "The page explains what members gain, how sessions work and the membership plans, with a gentle, reassuring tone.",
    ],
    services: web,
    tags: ["Health", "AI", "Membership"],
    shotAlts: ["InsightBridge landing page, full design"],
  },
  {
    slug: "barton-s-bake-shop",
    title: "Barton's Bake Shop",
    type: "Website",
    industry: "Bakery & flowers",
    category: "Web",
    summary: "Baked by hand, wrapped in flowers: a warm site for a family bakery.",
    about: [
      "A family bakery and flower shop needed one site for regulars ordering for pickup, couples planning a wedding cake and new visitors looking for opening hours.",
      "I designed the home page, shop, weddings and story sections, and the site is live as a concept.",
    ],
    services: ["Web design", "E-commerce", "Responsive"],
    tags: ["Food", "E-commerce", "Live site"],
    live: "https://bartons-bake-shop-concept-uiuxriaz-9739.vercel.app",
    shotAlts: ["Barton's Bake Shop website, full design"],
  },
  {
    slug: "veraluna",
    title: "Veraluna",
    type: "E-commerce landing page",
    industry: "Natural skincare",
    category: "Web",
    summary: "Reveal your natural glow: a soft, botanical store for restorative skincare.",
    about: [
      "Veraluna sells skincare that restores rather than masks. The page uses soft greens, natural photography and plenty of space to feel gentle and premium.",
      "It covers the brand philosophy, hero products, reviews and an easy path to the shop.",
    ],
    services: web,
    tags: ["Beauty", "E-commerce", "Brand"],
    shotAlts: ["Veraluna landing page, full design"],
  },
  {
    slug: "arcturus",
    title: "Arcturus",
    type: "Company website",
    industry: "Architecture & development",
    category: "Web",
    summary: "Build for legacy: landmark architecture for visionary developers.",
    about: [
      "Arcturus designs future landmarks for developers and enterprises. The site leans on bold type, structural grids and large photography to match that ambition.",
      "Sections present the studio, selected properties, insights and contact.",
    ],
    services: web,
    tags: ["Architecture", "Real estate", "Corporate"],
    shotAlts: ["Arcturus website, full design"],
  },
  {
    slug: "vibe",
    title: "Vibe",
    type: "E-commerce landing page",
    industry: "Functional drinks",
    category: "Web",
    summary: "Savor the mindful spark in every sip: a bright shop for a functional drink brand.",
    about: [
      "Vibe makes mindful functional drinks. The page is colourful and playful, with flavours front and centre and a short path to buying.",
      "It includes flavour highlights, ingredients, social proof and a shop-all call to action.",
    ],
    services: web,
    tags: ["Food & drink", "E-commerce", "Brand"],
    shotAlts: ["Vibe landing page, full design"],
  },
  {
    slug: "mojo-blend",
    title: "Mojo Blend",
    type: "E-commerce landing page",
    industry: "Functional brain energy",
    category: "Web",
    summary: "Pure functional power, nothing artificial: an energy blend for focused minds.",
    about: [
      "Mojo Blend is a functional brain energy drink with organic ingredients. The page needed to feel energetic but honest about what is inside.",
      "Ingredient callouts, benefits, reviews and shipping offers support the product shots.",
    ],
    services: web,
    tags: ["Food & drink", "E-commerce", "Brand"],
    shotAlts: ["Mojo Blend landing page, full design"],
  },
  {
    slug: "play-tennis",
    title: "Play Tennis",
    type: "Landing page",
    industry: "Tennis coaching",
    category: "Web",
    summary: "Train smarter, play stronger: coaching and community for every level.",
    about: [
      "Play Tennis connects the tennis community through play, learning and lifestyle. The page speaks to beginners, rising athletes and competitive players at the same time.",
      "Programs, coaches, schedules and membership are laid out so each player finds their next step.",
    ],
    services: web,
    tags: ["Sports", "Coaching", "Community"],
    shotAlts: ["Play Tennis landing page, full design"],
  },
  {
    slug: "plant-zone",
    title: "Plant Zone",
    type: "E-commerce landing page",
    industry: "Plant shop",
    category: "Web",
    summary: "Beautiful plants for a better life, delivered to your door.",
    about: [
      "Plant Zone is an online plant shop. The design keeps a calm, natural palette so the plants do the talking.",
      "Featured plants, categories, care tips and reviews lead visitors to the shop.",
    ],
    services: web,
    tags: ["E-commerce", "Lifestyle", "Retail"],
    shotAlts: ["Plant Zone landing page, full design"],
  },
  {
    slug: "quick-studio",
    title: "Quick Studio",
    type: "Service website",
    industry: "Archive digitising",
    category: "Web",
    summary: "Every archive tells a story: digitising photos, films and family history.",
    about: [
      "Quick Studio digitises photos, films and documents. The site explains a simple process and builds trust for people handing over precious memories.",
      "A clear how-it-works section, services, pricing and an order flow sit at the centre of the page.",
    ],
    services: web,
    tags: ["Services", "Photography", "Ordering"],
    shotAlts: ["Quick Studio website, full design"],
  },
  {
    slug: "wellness",
    title: "Wellness",
    type: "Landing page",
    industry: "Healthcare",
    category: "Web",
    summary: "An elegant mission to wellness: a trusted partner in healthcare.",
    about: [
      "Wellness offers care and health services for families. The page combines warm photography with clear information about services, team and plans.",
      "Sections cover health services, the team, subscriptions and testimonials.",
    ],
    services: web,
    tags: ["Healthcare", "Services", "Care"],
    shotAlts: ["Wellness landing page, full design"],
  },
  {
    slug: "game-web",
    title: "Game Web",
    type: "E-commerce landing page",
    industry: "Gaming hardware",
    category: "Web",
    summary: "Gaming, reimagined in premium gear: hardware for players who care about every click.",
    about: [
      "Game Web sells premium gaming gear. The page mixes bright 3D product renders with a light, clean layout that stands out from typical dark gaming stores.",
      "Product categories, feature callouts and a setup guide help players find the right gear.",
    ],
    services: web,
    tags: ["Gaming", "E-commerce", "Hardware"],
    shotAlts: ["Game Web landing page, full design"],
  },
  {
    slug: "aerobrew",
    title: "AeroBrew",
    type: "E-commerce landing page",
    industry: "Coffee machines",
    category: "Web",
    summary: "Engineered to extract every flavour: espresso machines and grinders for home baristas.",
    about: [
      "AeroBrew makes espresso machines and grinders. The page focuses on precision and control, with detailed product views and technical highlights.",
      "Machines, grinders, extraction features and guides lead to the shop.",
    ],
    services: web,
    tags: ["Coffee", "E-commerce", "Product"],
    shotAlts: ["AeroBrew landing page, full design"],
  },
  {
    slug: "yolo-heat",
    title: "Yolo Heat",
    type: "Website",
    industry: "Boilers & heating",
    category: "Web",
    summary: "New boilers, heating and energy solutions, with clear prices and fast installation.",
    about: [
      "Yolo Heat installs boilers and heating systems. The site had to make a stressful purchase feel simple, with prices, offers and steps shown up front.",
      "I designed the home page, the boiler range and the how-it-works pages.",
    ],
    services: ["Web design", "UI design", "Responsive"],
    tags: ["Home services", "Energy", "UK"],
    shotAlts: ["Yolo Heat home page", "Yolo Heat boiler range", "Yolo Heat how it works"],
  },
  {
    slug: "aerobloom",
    title: "AeroBloom",
    type: "Landing page",
    industry: "Urban agriculture",
    category: "Web",
    summary: "The smarter way to power urban agriculture: aeroponic systems that grow without limits.",
    about: [
      "AeroBloom builds aeroponic growing systems and an app platform for urban farms. The page explains a technical product in a fresh, approachable way.",
      "Use cases, systems, the app platform and a clear explore call to action make up the page.",
    ],
    services: web,
    tags: ["AgriTech", "Hardware", "Sustainability"],
    shotAlts: ["AeroBloom landing page, full design"],
  },
  {
    slug: "adaptfit",
    title: "AdaptFit",
    type: "Landing page",
    industry: "Fitness technology",
    category: "Web",
    summary: "Evolve beyond the limit: performance gear and biometrics for serious training.",
    about: [
      "AdaptFit pairs performance equipment with biometric tracking. The design uses bold type and dark, high-contrast product shots.",
      "The ecosystem, products and biometrics sections show how everything works together.",
    ],
    services: web,
    tags: ["Fitness", "Hardware", "Tech"],
    shotAlts: ["AdaptFit landing page, full design"],
  },
  {
    slug: "prophetic-pathway",
    title: "Prophetic Pathway",
    type: "Website",
    industry: "Spiritual guidance",
    category: "Web",
    summary: "Connect with trusted spiritual advisors instantly by chat, voice or video.",
    about: [
      "Prophetic Pathway connects people with verified spiritual advisors. The site needed to feel calm and trustworthy, and make booking a session easy.",
      "A simple process section, advisor highlights and session options guide visitors to their first conversation.",
    ],
    services: web,
    tags: ["Wellbeing", "Marketplace", "Booking"],
    shotAlts: ["Prophetic Pathway website, full design"],
  },
  {
    slug: "opsori",
    title: "Opsori Agro",
    type: "Brand identity",
    industry: "Agriculture",
    category: "Branding",
    summary: "Growing life, together: an open O with a seed at the centre.",
    about: [
      "Opsori Agro is an agricultural group. The identity is built around an open O with a seed at its centre, standing for one connected agricultural ecosystem.",
      "The case study covers the logo construction, colour, typography and the brand in use.",
    ],
    services: ["Logo design", "Brand identity", "Guidelines"],
    tags: ["Branding", "Agriculture", "Identity"],
    shotAlts: ["Opsori logo masters", "Opsori brand identity case study"],
  },
  {
    slug: "wayvi",
    title: "Wayvi",
    type: "Brand website",
    industry: "Clothing",
    category: "Web",
    summary: "Made to wear, made to bring us together: a clothing brand with a community heart.",
    about: [
      "Wayvi is a clothing brand built around community. The about page tells the brand story with relaxed lifestyle photography and a friendly voice.",
      "Story, values, community and a pledge section turn visitors into members.",
    ],
    services: web,
    tags: ["Fashion", "Brand", "Community"],
    shotAlts: ["Wayvi about page, full design"],
  },
  {
    slug: "bispace",
    title: "Bispace",
    type: "Landing page",
    industry: "Online courses",
    category: "Web",
    summary: "Hundreds of courses to unlock your creativity and grow your business.",
    about: [
      "Bispace is an online learning platform. The page highlights courses, creators and outcomes, with strong search right at the top.",
      "Categories, featured courses, statistics and testimonials guide learners to sign up.",
    ],
    services: web,
    tags: ["Education", "E-learning", "Marketplace"],
    shotAlts: ["Bispace landing page, full design"],
  },
  {
    slug: "archi-way",
    title: "Archi Way",
    type: "Company website",
    industry: "Building supplies",
    category: "Web",
    summary: "Your go-to Hebel and render supplier in Melbourne.",
    about: [
      "Archi Way supplies render, polystyrene, mouldings and Hebel products to Melbourne builders. The site puts products, brands and contact details within easy reach.",
      "Product ranges, stocked brands, projects and a quote request make up the page.",
    ],
    services: web,
    tags: ["Construction", "Supplier", "B2B"],
    shotAlts: ["Archi Way website, full design"],
  },
  {
    slug: "oblix",
    title: "Oblix",
    type: "Restaurant website",
    industry: "Restaurant",
    category: "Web",
    summary: "A moody restaurant site for an opening night: menu, story and press.",
    about: [
      "Oblix is a restaurant preparing for its opening. The site uses dark, rich photography and a strong red accent to set the mood.",
      "I designed the home, about and press pages, with menu highlights and reservations.",
    ],
    services: ["Web design", "UI design", "Responsive"],
    tags: ["Restaurant", "Hospitality", "Food"],
    shotAlts: ["Oblix about cover", "Oblix press cover", "Oblix home page", "Oblix about page", "Oblix press page"],
  },
  {
    slug: "leeds-plumber",
    title: "Leeds Plumber",
    type: "Local business website",
    industry: "Plumbing",
    category: "Web",
    summary: "Burst pipe? A plumber at your door within the hour, with no call-out charge.",
    about: [
      "Leeds Plumber handles emergency and everyday plumbing. The site is built for stressed visitors on their phones: call buttons, response times and trust signals come first.",
      "Services, prices, reviews and areas covered follow, so people can book with confidence.",
    ],
    services: web,
    tags: ["Local business", "Home services", "UK"],
    shotAlts: ["Leeds Plumber website, full design"],
  },
  {
    slug: "ldm-services",
    title: "LDM Services",
    type: "Local business website",
    industry: "Carpet cleaning",
    category: "Web",
    summary: "Carpets that look new again: one local cleaner for every carpet, rug and sofa.",
    about: [
      "LDM Services cleans carpets, rugs and sofas. The site shows before-and-after results, clear services and a fast way to get a quote.",
      "Trust badges, reviews and a 24-hour reply promise make it easy to get in touch.",
    ],
    services: web,
    tags: ["Local business", "Home services", "UK"],
    shotAlts: ["LDM Services website, full design"],
  },
];

const figmaProjects: Project[] = entries.map(({ shotAlts, ...e }) => ({ ...e, cover: `${dir(e.slug)}/cover.webp`, shots: shots(e.slug, ...shotAlts) }));

/** Earlier projects not in the Figma set (mobile apps and older work) stay after the 35. */
const taken = new Set(figmaProjects.map((p) => p.slug));
const earlier: Project[] = legacyProjects
  .filter((p) => !taken.has(p.slug))
  .map((p) => ({
    slug: p.slug,
    title: p.title,
    type: p.eyebrow,
    industry: p.sub,
    category: p.category === "Product" ? "Dashboard" : p.category,
    summary: p.summary,
    about: [p.challenge, p.approach],
    services: p.deliverables.split(/,\s*/).map((d) => d.charAt(0).toUpperCase() + d.slice(1)),
    tags: p.tags,
    live: p.live,
    cover: p.cover,
    shots: p.gallery.map((s) => ({ src: s.src, alt: s.caption })),
  }));

/** Full case studies: the hero section is the cover, the remaining sections follow in order. */
const withCaseStudy = (p: Project): Project => {
  const sections = caseStudySections[p.slug];
  if (!sections) return p;
  return {
    ...p,
    caseStudy: true,
    cover: `${dir(p.slug)}/cover.webp`,
    hero: `${dir(p.slug)}/cs-01.webp`,
    shots: sections.slice(1).map(([width, height], i) => ({
      src: `${dir(p.slug)}/cs-${String(i + 2).padStart(2, "0")}.webp`,
      alt: `${p.title} case study, part ${i + 1}`,
      width,
      height,
    })),
  };
};

const caseStudies = earlier.filter((p) => caseStudySections[p.slug]).map(withCaseStudy);
const others = earlier.filter((p) => !caseStudySections[p.slug]);

export const projects: Project[] = [...figmaProjects, ...caseStudies, ...others].map((p) => ({ ...p, story: stories[p.slug] }));

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const categories = ["All", "Web", "Dashboard", "Mobile", "Branding"] as const;

/** Hostname shown for a live link, e.g. "techreion.com". */
export const liveHost = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

/** Every image under /img/work has a 960px "-sm" copy. Use it for cards and small screens. */
const hasSmall = (src: string) => src.startsWith("/img/work/") && src.endsWith(".webp");
export const small = (src: string) => (hasSmall(src) ? src.replace(/\.webp$/, "-sm.webp") : src);
export const srcSet = (src: string) => (hasSmall(src) ? `${small(src)} 960w, ${src} 1920w` : undefined);
