/**
 * Long, Dribbble-style project descriptions: what the project is, why it was made,
 * who it is for, and what is inside the design. Keep them honest: no invented client
 * results or numbers that are not in the design itself.
 */
export type Story = {
  /** What it is: two or three short paragraphs. */
  what: string[];
  /** Why it was made: the problem the design solves. */
  why: string;
  /** Who it is for. */
  who: string;
  /** What is inside the design, as a short list. */
  inside: string[];
};

export const stories: Record<string, Story> = {
  techreion: {
    what: [
      "Techreion is a software studio that brings design, development, mobile apps and practical AI and cloud work under one roof. This is the full website I designed for them, and it is live at techreion.com.",
      "Alongside the public site I designed a custom admin dashboard, so the team can edit every page and section themselves without waiting for a designer or developer.",
    ],
    why: "Studios that offer many services often end up with a website that reads like four different companies. Techreion needed one clear promise, an easy-to-scan offer and a site the team could keep fresh on its own.",
    who: "Founders and product teams looking for one dependable partner to design, build and run their software, and the Techreion team, who manage the content day to day.",
    inside: [
      "Home, Work, About, Process, Services, Blog and Contact pages",
      "A four-step process: Discovery, Design, Build, Optimize",
      "Service pages that share one clear structure",
      "Custom admin dashboard where every section maps to editable fields",
      "Desktop and mobile layouts, built and live",
    ],
  },
  "zeetech-studio": {
    what: [
      "ZeeTech Studio designs and builds digital products for growing teams. I designed their studio website, which is live at zeetech.bd.",
      "The page opens with a bold, colourful hero and then settles into a calmer grid, so the work, the process and the people are easy to read.",
    ],
    why: "Agency sites often feel cold and corporate. ZeeTech wanted visitors to feel the energy of the team and still understand quickly what the studio does and how a project runs.",
    who: "Start-ups and businesses looking for a product partner, and people who might want to join the team.",
    inside: [
      "Bold hero with a trusted-by logo strip",
      "Service cards and a step-by-step process",
      "Selected work and testimonials",
      "A friendly careers section that shows the team",
      "Desktop and mobile layouts, built and live",
    ],
  },
  vibora: {
    what: [
      "VIBORA is a padel platform for city leagues, weekend open tournaments and court-side live scoring. This landing page introduces the product to players and clubs.",
      "A giant wordmark, a live scoreboard, league tables and featured events show the product in action before anyone signs up.",
    ],
    why: "Padel is growing fast, but leagues are still run with group chats and spreadsheets. The page had to carry the energy of a match night while making joining a league feel simple.",
    who: "Amateur and competitive padel players who want regular matches, and clubs that want an easy way to run leagues and show live scores.",
    inside: [
      "Big, sporty hero with the VIBORA wordmark",
      "Live point-by-point scoreboard preview",
      "League tables and upcoming open events",
      "How joining a league works, step by step",
      "Clear sign-up calls to action throughout",
    ],
  },
  duskara: {
    what: [
      "Duskara runs small retreats in places with truly dark skies, far from city lights. I designed the landing page that sells these night-sky escapes.",
      "The page moves from a starry, cinematic hero into the story behind Duskara, why dark skies matter, a carousel of retreats, guest stories, FAQs and a booking call to action.",
    ],
    why: "A retreat is an emotional purchase, but people still need practical answers about dates, places and what is included. The design had to feel calm and beautiful without hiding the details.",
    who: "Travellers who want to switch off, stargazers, couples and small groups looking for a quiet, memorable trip.",
    inside: [
      "Full-screen starry hero",
      "The Duskara story and why it works",
      "Retreat carousel with locations and details",
      "Guest stories and an FAQ",
      "Booking call to action",
    ],
  },
  verta: {
    what: [
      "VERTA helps runners find and register for mountain trail races. The landing page is built around big landscape photography and a clear path from browsing to signing up.",
      "Runners can see the race calendar, upcoming events, adventure trips and training plans in one place.",
    ],
    why: "Trail race information is scattered across many small websites. VERTA brings it together so runners can compare races and pick their next challenge with confidence.",
    who: "Trail and ultra runners of every level, from people planning their first mountain race to experienced athletes building a season.",
    inside: [
      "Landscape-led hero",
      "Race calendar and upcoming events",
      "Adventures and destination highlights",
      "Training plans",
      "Final registration call to action",
    ],
  },
  tailo: {
    what: [
      "Tailo is a pet health app that keeps activity, medication, vaccines and vet chats in one friendly place. This is the landing page that introduces the app.",
      "The page explains the app in a warm, trustworthy way, with real app screens, feature highlights, a how-it-works flow, pricing and a section for vets.",
    ],
    why: "Pet owners juggle vaccine cards, reminders and vet messages across paper and different apps. Tailo turns everyday pet moments into clear health signals, and the page needed to make that feel simple.",
    who: "Busy dog and cat owners who want to stay on top of their pet's health, and vets who want an easier way to stay in touch with clients.",
    inside: [
      "Friendly hero with app screens",
      "Feature highlights: activity, meds, vaccines, vet chat",
      "How it works in a few steps",
      "Pricing plans",
      "A section for vets and a download call to action",
    ],
  },
  visitly: {
    what: [
      "Visitly is a workspace for home care agencies. It helps coordinators plan visits, cover call-outs and keep every change in view. I designed the marketing landing page.",
      "The page uses a dark, calm look that feels serious and reliable, with a human tone of voice. It pairs with the Visitly dashboard design, which is also in this portfolio.",
    ],
    why: "In home care, a missed visit affects a real person. Agencies need to trust a tool before they switch, so the page explains the platform clearly and answers common questions up front.",
    who: "Home care agency owners, care coordinators and managers who schedule caregivers every day.",
    inside: [
      "Dark hero with the core promise",
      "Platform overview with product UI",
      "How it works",
      "Frequently asked questions",
      "Demo request call to action",
    ],
  },
  oxton: {
    what: [
      "Oxton is a SaaS workspace for automations. It connects inboxes, invoices and approvals into workflows, and shows the team what is running, what needs a person and what went wrong.",
      "I designed the main dashboard screens and the everyday modals the team uses to review and fix work.",
    ],
    why: "Automation tools often hide what they are doing until something breaks. Oxton needed a dashboard that makes the state of every workflow obvious at a glance, so people only step in when it matters.",
    who: "Operations and finance teams who handle a lot of repeat work, such as invoice processing and approvals.",
    inside: [
      "Overview with key workflow stats",
      "Workflow lists with filters and status",
      "Invoice triage and review queues",
      "Modals for creating and editing automations",
      "Clean, consistent table and card components",
    ],
  },
  tandem: {
    what: [
      "Tandem is a task management workspace for small teams, built around the idea of small steps and shared progress.",
      "I designed the dashboard in a calm dark mode, covering the overview, a personal task board, task details and the modals for creating and assigning work.",
    ],
    why: "Many project tools feel heavy and busy. Tandem keeps things focused, so a team can see what matters today without wading through settings and noise.",
    who: "Small product, design and marketing teams who want a simple shared view of their work.",
    inside: [
      "Overview with team progress",
      "My Tasks board",
      "Task detail view with comments and status",
      "Create and assign task modals",
      "Dark mode interface",
    ],
  },
  "jets-tribeca": {
    what: [
      "Jets Tribeca runs private jet charters. I designed their internal back office, where the team manages trips, empty legs, operators, brokers, clients and payments.",
      "The dashboard brings together reports, data-heavy tables and the many forms behind daily work.",
    ],
    why: "The team was running a complex business from spreadsheets. They needed one place where every trip, contact and payment is connected and easy to find.",
    who: "Charter coordinators, sales staff and finance people at a private aviation company.",
    inside: [
      "Reports overview",
      "Trip and itinerary tables",
      "Empty leg management",
      "Operators, brokers and client records",
      "Receivables and follow-up forms",
    ],
  },
  "visitly-dashboard": {
    what: [
      "This is the product side of Visitly: the dashboard where care coordinators start their day. It shows who is visiting whom, which visits need cover and what has changed.",
      "I designed sign-in, the daily overview, visit coverage, replacement suggestions and the review flows behind them.",
    ],
    why: "When a caregiver calls in sick, coordinators have minutes to find cover. The dashboard puts the problem and the best replacement options in front of them straight away.",
    who: "Care coordinators and agency managers who plan and adjust visits throughout the day.",
    inside: [
      "Sign-in screen",
      "Daily overview of visits and coverage",
      "Visit coverage with gaps highlighted",
      "Caregiver replacement suggestions",
      "Review and confirmation flows",
    ],
  },
  synq: {
    what: [
      "SYNQ brings a team's tasks, chats and files into one workspace. The landing page explains the product using real interface previews rather than abstract illustrations.",
      "Each section focuses on one idea, such as solutions, integrations, features or pricing, and ends with a clear next step.",
    ],
    why: "Teams waste hours chasing updates across different tools. The page shows, in plain words and real screens, how SYNQ puts everything in one place.",
    who: "Team leads and small companies tired of switching between task, chat and file apps.",
    inside: [
      "Hero with the core message: stop chasing updates",
      "Solutions for different team types",
      "Integrations section",
      "Feature highlights with product UI",
      "Pricing plans and final call to action",
    ],
  },
  insightbridge: {
    what: [
      "InsightBridge offers guided reflection sessions supported by AI and overseen by licensed professionals. I designed the landing page that introduces the membership.",
      "The tone is gentle and reassuring, with soft colours and plenty of space so the page never feels clinical.",
    ],
    why: "Mental wellbeing products need trust before anything else. The page explains clearly how AI and real professionals work together, and how privacy is protected.",
    who: "Adults who want regular, guided space to reflect and look after their mental wellbeing.",
    inside: [
      "Calm hero with the core promise",
      "What members gain",
      "How sessions work",
      "Professional oversight and privacy",
      "Membership plans",
    ],
  },
  "barton-s-bake-shop": {
    what: [
      "Barton's Bake Shop is a family bakery that also sells flowers. I designed a warm, photo-led website for it, and the concept is live to explore.",
      "The site gives three kinds of visitors their own clear path: regulars ordering for pickup, couples planning a wedding cake, and new visitors looking for hours and directions.",
    ],
    why: "Small bakeries often rely on social media alone, which makes ordering and wedding enquiries messy. A simple, friendly site brings it all together and sells the bakes with big photos.",
    who: "Local customers, couples planning weddings and anyone visiting the shop for the first time.",
    inside: [
      "Home page with three clear paths",
      "Shop with pickup-time ordering",
      "Weddings page",
      "The family story",
      "Live concept site",
    ],
  },
  veraluna: {
    what: [
      "Veraluna sells natural skincare that restores rather than masks. The e-commerce landing page uses soft greens, botanical photography and lots of space to feel gentle and premium.",
      "It walks visitors from the brand philosophy to hero products, reviews and the shop.",
    ],
    why: "Skincare shoppers are careful about what they put on their skin. The page builds trust with calm design and clear product stories before asking for the sale.",
    who: "Shoppers looking for clean, natural skincare and a brand they can trust.",
    inside: [
      "Soft botanical hero",
      "Brand philosophy",
      "Hero products with key ingredients",
      "Customer reviews",
      "Shop call to action",
    ],
  },
  arcturus: {
    what: [
      "Arcturus is an architecture and development company that designs future landmarks. I designed their company website.",
      "Bold type, structural grids and large photography match the ambition of their work.",
    ],
    why: "Developers and enterprises choose architects on trust and track record. The site lets the projects speak while keeping the studio's story and contact details close.",
    who: "Property developers, investors and large organisations planning major buildings.",
    inside: [
      "Bold hero: build for legacy",
      "About the studio",
      "Selected properties and projects",
      "Insights",
      "Contact",
    ],
  },
  vibe: {
    what: [
      "Vibe is a functional drink brand. The e-commerce landing page is bright, colourful and playful, with the flavours front and centre.",
      "It keeps the path to buying short, while still explaining what is inside each can.",
    ],
    why: "Drink brands compete on shelf appeal. Online, the page has to grab attention just as fast and make it easy to try a flavour.",
    who: "Health-curious drinkers who want a tasty, mindful alternative to sugary sodas.",
    inside: [
      "Colourful hero with the product",
      "Flavour highlights",
      "Ingredients and benefits",
      "Social proof",
      "Shop-all call to action",
    ],
  },
  "mojo-blend": {
    what: [
      "Mojo Blend is a functional brain energy drink made with organic ingredients. The landing page feels energetic but stays honest about what is inside.",
      "Product shots are supported by ingredient callouts, benefits, reviews and shipping offers.",
    ],
    why: "Energy drinks often hide behind loud marketing. Mojo Blend wanted to stand out by being clear about its ingredients and what they do.",
    who: "Students, creators and professionals looking for clean focus and energy.",
    inside: [
      "High-energy product hero",
      "Ingredient callouts",
      "Benefits for focus and energy",
      "Customer reviews",
      "Shipping offers and shop call to action",
    ],
  },
  "play-tennis": {
    what: [
      "Play Tennis connects the tennis community through play, learning and lifestyle. The landing page presents coaching programmes and membership.",
      "It speaks to beginners, rising athletes and competitive players at the same time, so everyone can find their next step.",
    ],
    why: "Clubs often have great coaching but confusing information. The page lays out programmes, coaches and schedules clearly to turn interest into bookings.",
    who: "Tennis players of every level, and parents looking for coaching for their children.",
    inside: [
      "Sporty hero: train smarter, play stronger",
      "Programmes for each level",
      "Coaches",
      "Schedules",
      "Membership plans",
    ],
  },
  "plant-zone": {
    what: [
      "Plant Zone is an online plant shop. The design uses a calm, natural palette so the plants do the talking.",
      "Visitors can browse featured plants and categories, read simple care tips and see reviews before heading to the shop.",
    ],
    why: "Buying plants online feels risky: will it arrive healthy, and will I keep it alive? The page answers those worries with care tips and reviews.",
    who: "Home and office plant lovers, from first-time plant parents to collectors.",
    inside: [
      "Fresh green hero",
      "Featured plants",
      "Shop by category",
      "Care tips",
      "Reviews and shop call to action",
    ],
  },
  "quick-studio": {
    what: [
      "Quick Studio digitises old photos, films and documents. I designed the service website that explains how it works.",
      "A clear how-it-works section, services, pricing and an order flow sit at the centre of the page.",
    ],
    why: "People are handing over precious family memories. The site has to build trust and make a simple process feel safe.",
    who: "Families and individuals who want to preserve old photos, home videos and documents.",
    inside: [
      "Warm hero: every archive tells a story",
      "How it works, step by step",
      "Services for photos, films and documents",
      "Pricing",
      "Order call to action",
    ],
  },
  wellness: {
    what: [
      "Wellness is a healthcare provider offering care and health services for families. The landing page combines warm photography with clear information.",
      "It covers health services, the care team, subscription plans and patient testimonials.",
    ],
    why: "Healthcare websites can feel cold and confusing. This page aims to feel elegant and welcoming while making it easy to understand services and plans.",
    who: "Families and individuals looking for a trusted, ongoing healthcare partner.",
    inside: [
      "Elegant hero",
      "Health services",
      "Meet the team",
      "Subscription plans",
      "Testimonials",
    ],
  },
  "game-web": {
    what: [
      "Game Web sells premium gaming gear. The e-commerce landing page mixes bright 3D product renders with a light, clean layout.",
      "This look stands out from the usual dark gaming stores and lets the products shine.",
    ],
    why: "Gamers care about every detail of their gear. The page uses feature callouts and a setup guide to help them pick the right products.",
    who: "PC and console gamers who want quality hardware for their setup.",
    inside: [
      "3D product hero",
      "Product categories",
      "Feature callouts",
      "Setup guide",
      "Shop call to action",
    ],
  },
  aerobrew: {
    what: [
      "AeroBrew makes espresso machines and grinders for home baristas. The e-commerce landing page focuses on precision and control.",
      "Detailed product views and technical highlights explain what makes each machine special.",
    ],
    why: "Espresso machines are a big purchase. Buyers want to understand the engineering before they commit, so the page shows the details clearly.",
    who: "Home baristas and coffee lovers ready to invest in serious equipment.",
    inside: [
      "Product hero",
      "Machines and grinders range",
      "Extraction features",
      "Brewing guides",
      "Shop call to action",
    ],
  },
  "yolo-heat": {
    what: [
      "Yolo Heat installs boilers and heating systems. I designed the website, including the home page, the boiler range and the how-it-works pages.",
      "Prices, offers and steps are shown up front, so a stressful purchase feels simple.",
    ],
    why: "When your boiler breaks, you want a fixed price and a fast fit, not a sales call. The site gives people the information they need to decide quickly.",
    who: "Homeowners and landlords who need a new boiler or heating system.",
    inside: [
      "Home page with clear pricing",
      "Boiler range",
      "How it works",
      "Offers and finance",
      "Quote call to action",
    ],
  },
  aerobloom: {
    what: [
      "AeroBloom builds aeroponic growing systems and an app platform for urban farms. The landing page explains a technical product in a fresh, approachable way.",
      "It covers use cases, the systems themselves and the app that controls them.",
    ],
    why: "Aeroponics can sound complicated. The page makes the benefits easy to grasp for people who are new to the idea.",
    who: "Urban farmers, restaurants, schools and businesses interested in growing food locally.",
    inside: [
      "Fresh hero",
      "Use cases",
      "Growing systems",
      "App platform",
      "Explore call to action",
    ],
  },
  adaptfit: {
    what: [
      "AdaptFit pairs performance training equipment with biometric tracking. The landing page uses bold type and dark, high-contrast product shots.",
      "It shows how the equipment and biometrics work together as one ecosystem.",
    ],
    why: "Serious athletes want data, not just gear. The page explains how AdaptFit connects both to help them train smarter.",
    who: "Athletes and committed fitness enthusiasts who track their performance.",
    inside: [
      "Bold dark hero",
      "The AdaptFit ecosystem",
      "Products",
      "Biometrics",
      "Call to action",
    ],
  },
  "prophetic-pathway": {
    what: [
      "Prophetic Pathway connects people with verified spiritual advisors by chat, voice or video. I designed the website.",
      "A simple process section, advisor highlights and session options guide visitors to their first conversation.",
    ],
    why: "Trust is everything in spiritual guidance. The site feels calm and makes it clear that advisors are verified and booking is easy.",
    who: "People looking for spiritual guidance and a trusted advisor to talk to.",
    inside: [
      "Calm hero",
      "How it works",
      "Advisor highlights",
      "Session options: chat, voice and video",
      "Booking call to action",
    ],
  },
  opsori: {
    what: [
      "Opsori Agro is an agricultural group. I designed its brand identity, built around an open O with a seed at its centre.",
      "The mark stands for one connected agricultural ecosystem: growing life, together.",
    ],
    why: "The group needed one identity that could sit across different agricultural businesses and still feel warm and natural.",
    who: "Farmers, partners and customers of the Opsori Agro group.",
    inside: [
      "Logo concept and construction",
      "Colour palette",
      "Typography",
      "Brand in use: mockups and applications",
    ],
  },
  wayvi: {
    what: [
      "Wayvi is a clothing brand built around community. I designed the brand website's story page with relaxed lifestyle photography and a friendly voice.",
      "It shares the brand story, values and community, and ends with a pledge that invites visitors to join in.",
    ],
    why: "Wayvi sells more than clothes. The page needed to make visitors feel part of something before they shop.",
    who: "Young, socially minded shoppers who care about the brands they wear.",
    inside: [
      "Lifestyle hero",
      "Brand story",
      "Values",
      "Community",
      "Pledge section",
    ],
  },
  bispace: {
    what: [
      "Bispace is an online learning platform with hundreds of courses. The landing page highlights courses, creators and outcomes.",
      "A strong search sits right at the top, so learners can find what they want straight away.",
    ],
    why: "Learning platforms can overwhelm people with choice. Clear categories and featured courses help learners start quickly.",
    who: "Creative people and small business owners who want to learn new skills online.",
    inside: [
      "Hero with search",
      "Course categories",
      "Featured courses",
      "Statistics",
      "Testimonials and sign-up",
    ],
  },
  "archi-way": {
    what: [
      "Archi Way supplies render, polystyrene, mouldings and Hebel products to builders in Melbourne. I designed their company website.",
      "Products, stocked brands and contact details are always within easy reach.",
    ],
    why: "Builders need to find the right product and get a quote fast. The site cuts the clutter and gets them there.",
    who: "Builders, renderers and contractors in the Melbourne area.",
    inside: [
      "Hero: your go-to Hebel and render supplier",
      "Product ranges",
      "Stocked brands",
      "Projects",
      "Quote request",
    ],
  },
  oblix: {
    what: [
      "Oblix is a restaurant preparing for its opening night. I designed the website with dark, rich photography and a strong red accent.",
      "The site includes home, about and press pages, with menu highlights and reservations.",
    ],
    why: "A new restaurant needs to build excitement before it opens. The moody design sets the atmosphere and makes booking easy.",
    who: "Diners looking for a special night out, and press covering the opening.",
    inside: [
      "Moody home page",
      "About the restaurant",
      "Press page",
      "Menu highlights",
      "Reservations",
    ],
  },
  "leeds-plumber": {
    what: [
      "Leeds Plumber handles emergency and everyday plumbing. The website is built for stressed visitors on their phones.",
      "Call buttons, response times and trust signals come first, followed by services, prices, reviews and areas covered.",
    ],
    why: "When a pipe bursts, nobody wants to read. The site gets people to a phone call in seconds and gives them reasons to trust the business.",
    who: "Homeowners and landlords in Leeds with an urgent or planned plumbing job.",
    inside: [
      "Emergency hero with call button",
      "Response time and no call-out charge",
      "Services and prices",
      "Reviews",
      "Areas covered",
    ],
  },
  "ldm-services": {
    what: [
      "LDM Services cleans carpets, rugs and sofas. The website shows before-and-after results, clear services and a fast way to get a quote.",
      "Trust badges, reviews and a 24-hour reply promise make it easy to get in touch.",
    ],
    why: "Cleaning results are hard to describe in words. Before-and-after images do the selling, and the quote form keeps it simple.",
    who: "Homeowners, tenants and landlords who want carpets and furniture cleaned.",
    inside: [
      "Hero with the core promise",
      "Before and after results",
      "Services",
      "Reviews and trust badges",
      "Quote request",
    ],
  },

  /* ---- full case studies from the "Final PDF" Figma page ---- */
  "london-city": {
    what: [
      "London City is a redesign case study of a city data dashboard. It brings weather, transport, air quality and maps for London into one clear view.",
      "The case study walks through the full process, from research and wireframes to the style guide and the final dashboard UI.",
    ],
    why: "City data is useful but very hard to read when it is spread across many sources. The goal was to make it understandable at a glance: London, insights, data and trends in one dashboard.",
    who: "Residents, commuters and city teams who want quick, reliable information about London.",
    inside: [
      "Problem and research",
      "User needs and information structure",
      "Wireframes",
      "Style guide: colours, type and components",
      "Final dashboard screens",
    ],
  },
  "smart-health-bd": {
    what: [
      "Smart Health BD is a redesign case study of Bangladesh's digital health app. It brings health records, vaccines, appointments and lab tests into one place.",
      "The case study covers research, information architecture, user flows and the final mobile UI.",
    ],
    why: "Important health services were buried in a confusing app. The redesign makes them easy to find and use for everyone, including first-time smartphone users.",
    who: "Citizens of Bangladesh managing their own and their family's health records.",
    inside: [
      "Research and problem statement",
      "Information architecture",
      "User flows",
      "Wireframes",
      "Final app screens",
    ],
  },
  enid: {
    what: [
      "eNID is a case study revamping the NID Wallet app, Bangladesh's digital national ID. It puts a digital smart card, NID services and support in one simple app.",
      "The work covers research, a refreshed brand, user flows, the final UI and testing.",
    ],
    why: "An essential app that too many people found hard to use. The aim was to make national ID services simple: your national identity, simplified.",
    who: "Every citizen of Bangladesh who needs to view, use or update their national ID.",
    inside: [
      "Research and pain points",
      "Brand refresh",
      "User flows",
      "Final app screens",
      "Usability testing",
    ],
  },
  "foods-land": {
    what: [
      "Foods Land is a fresh, fun recipe-sharing website. It features hot recipes, cooking times and creator profiles.",
      "The case study shows the thinking behind the layout, the visual style and the final pages.",
    ],
    why: "Recipe sites are often full of ads and very little joy. Foods Land puts the food and the cooks first.",
    who: "Home cooks looking for inspiration, and food creators who want to share their recipes.",
    inside: [
      "Project overview and tools",
      "UX thinking",
      "Recipe pages",
      "Blog",
      "Final website design",
    ],
  },
  "blue-nest": {
    what: [
      "Blue Nest is a real estate landing page for buying, renting and selling homes, with verified agents and real-time listings.",
      "The case study covers the goals, the desktop and mobile screens and the final mockups.",
    ],
    why: "Property search should feel safe, not risky. The design leads with verified agents and a quick, clear property search.",
    who: "Home buyers, renters and sellers looking for a trustworthy property platform.",
    inside: [
      "Project goals",
      "Property search",
      "Desktop landing page",
      "Mobile screens",
      "Mockups",
    ],
  },
  "strive-fit": {
    what: [
      "Strive Fit is a fitness tracking app with more than 50 screens. It covers workouts, schedules, meals, sleep and progress.",
      "The case study goes from research and wireframes to the brand, icons and final UI in both dark and light mode.",
    ],
    why: "Fitness data is everywhere, but progress is hard to see. Strive Fit brings it together so people can see how they are doing and stay motivated.",
    who: "People who want to get fitter and track their progress in one app.",
    inside: [
      "Splash and onboarding",
      "Registration flow",
      "Home screen overview",
      "Dark mode and light mode",
      "45+ final UI screens",
    ],
  },
  namjari: {
    what: [
      "Namjari is a case study and redesign of Bangladesh's land mutation service app. It includes a clear citizen login and a Bangla-first interface.",
      "The work started with a field visit and research, then moved through user flows to the final UI.",
    ],
    why: "A government service that should be simple, and wasn't. The redesign makes land mutation easier to understand and complete.",
    who: "Landowners and citizens of Bangladesh applying for land mutation.",
    inside: [
      "Field visit and research",
      "Problems found",
      "User flows",
      "Bangla-first UI",
      "Final app screens",
    ],
  },
  curtail: {
    what: [
      "Curtail is a bold business-growth website with services, security and performance stories, designed for desktop and mobile.",
      "The case study shows the typography, colour and branding choices behind the final UI.",
    ],
    why: "Too much text, not enough clarity. Curtail needed a site that explains its services quickly and looks confident.",
    who: "Businesses looking for a growth partner.",
    inside: [
      "Project overview",
      "Typography",
      "Colour and branding",
      "Desktop pages",
      "Mobile pages",
    ],
  },
  projecta: {
    what: [
      "Projecta is a project management dashboard with line-ups, trending tasks, weekly activity and time tracking.",
      "The case study includes the logo, style guide, components and final UI for desktop and tablet.",
    ],
    why: "Many project tools feel heavy before you even start. Projecta keeps the essentials in view and the rest out of the way.",
    who: "Designers, freelancers and small teams managing several projects.",
    inside: [
      "Introduction",
      "Logo",
      "Style guide",
      "Components",
      "Final dashboard screens",
    ],
  },
  aidabail: {
    what: [
      "AidAbail is a volunteer platform dashboard. Organisations can post opportunities, review applications and manage schedules.",
      "The case study covers the style guide, wireframes and final UI.",
    ],
    why: "Volunteer coordination still runs on spreadsheets. AidAbail gives organisations one place to manage it.",
    who: "Non-profits and organisations that work with volunteers.",
    inside: [
      "About the project",
      "Style guide",
      "Wireframes",
      "Final dashboard screens",
    ],
  },
  "easy-style": {
    what: [
      "Easy Style is a responsive fashion e-commerce landing page that makes it easy to discover and shop new styles.",
      "The case study shows the logo, typography, colour and final UI on desktop and mobile.",
    ],
    why: "Most fashion shopping happens on a phone. Easy Style was designed mobile-first, so browsing and buying feel natural on any screen.",
    who: "Fashion shoppers who want a quick, stylish shopping experience.",
    inside: [
      "Introduction",
      "Logo",
      "Typography and colour",
      "Desktop landing page",
      "Mobile screens",
    ],
  },
  sewa: {
    what: [
      "SEWA is a landing page for an AI-powered WordPress e-commerce plugin, designed for desktop and mobile.",
      "The case study covers typography, colour, components and the final UI.",
    ],
    why: "Store owners don't buy “AI”. They buy results. The page explains what the plugin actually does for their sales.",
    who: "WordPress store owners who want smarter e-commerce tools.",
    inside: [
      "Introduction",
      "Typography and colour",
      "Components",
      "Desktop landing page",
      "Mobile screens",
    ],
  },
  "tattoo-stencil": {
    what: [
      "Tattoo Stencil is an AI app that turns any photo into a clean tattoo stencil. It includes style presets, adjustments, a gallery and a product shop.",
      "The case study covers research, competitor analysis, user flow, sitemap, wireframes and more than 60 final screens.",
    ],
    why: "Artists spend hours turning photos into clean stencils. The app does it in seconds and keeps their designs organised.",
    who: "Tattoo artists and tattoo lovers planning their next piece.",
    inside: [
      "About the app, problem and solutions",
      "Typography and colour",
      "Competitor analysis",
      "User flow and sitemap",
      "Wireframes and 60+ final screens",
    ],
  },
};
