/** Copy for Home, Services, About and Contact, taken from the Figma design. */

export const stats = [
  { value: 2.5, dec: 1, sfx: "", label: "Years in UI/UX design", note: "Thoughtful work, every day" },
  { value: 150, dec: 0, sfx: "+", label: "Projects completed", note: "From first idea to final handoff" },
  { value: 4.9, dec: 1, sfx: "/5", label: "Client rating", note: "Across Upwork, Fiverr & direct clients" },
];

/** Home "What I do" accordion. */
export const homeServices = [
  { title: "UI/UX Design", body: "Research-led product design for web and mobile — user flows, wireframes and polished, accessible interfaces your developers can build with confidence.", tags: ["User flows", "Wireframes", "UI design", "Prototypes"], img: "/img/svc-oxton.webp", caption: "Oxton · Workflow dashboard" },
  { title: "Web Design & Development", body: "Marketing sites and landing pages that explain your offer clearly, load fast and turn visitors into conversations.", tags: ["Landing pages", "Websites", "Responsive", "CMS"], img: "/img/projects/techreion.webp", caption: "Techreion · Studio website" },
  { title: "Mobile App Design", body: "iOS and Android apps designed flow by flow, with every state covered and notes your developers can follow.", tags: ["iOS", "Android", "Flows", "Handoff"], img: "/img/projects/orbi.webp", caption: "Orbi · Social discovery app" },
  { title: "Webflow & Framer", body: "No-code builds for teams that want to edit their own site, with clean structure and reusable sections.", tags: ["Webflow", "Framer", "CMS", "Animations"], img: "/img/projects/barton-s-bake-shop.webp", caption: "Barton's · Bakery website" },
  { title: "Branding & Identity", body: "Simple, flexible identities — logo, colour and type — that work as well in the product as on a business card.", tags: ["Logo", "Colour", "Typography", "Guidelines"], img: "/img/projects/mojo-blend.webp", caption: "Mojo Blend · Brand study" },
  { title: "Design Systems", body: "Tokens, components and documentation that keep your product consistent as the team and the product grow.", tags: ["Tokens", "Components", "Auto layout", "Docs"], img: "/img/gallery/projecta-3.webp", caption: "Projecta · Component library" },
];

/** Services page "Six ways I can help". */
export const services = [
  { title: "Product (UI/UX) Design", body: "End-to-end product design for SaaS and web apps: flows, wireframes, high-fidelity UI and interactive prototypes.", tags: ["User flows", "Wireframes", "UI design", "Prototypes"], img: "/img/svc-oxton.webp", caption: "Oxton · Workflow dashboard" },
  { title: "Website Design", body: "Marketing websites and landing pages that explain what you do, build trust and turn visitors into enquiries.", tags: ["Landing pages", "Company sites", "E-commerce", "Responsive"], img: "/img/projects/zeetech-studio.webp", caption: "ZeeTech Studio · Agency website" },
  { title: "Mobile App Design", body: "iOS and Android apps designed flow by flow, from onboarding to settings, with every state covered.", tags: ["iOS", "Android", "Onboarding", "Handoff"], img: "/img/projects/tattoo-stencil.webp", caption: "Tattoo Stencil · AI app" },
  { title: "Design Systems", body: "Variables, components and auto layout that scale with your product and stay in sync with code.", tags: ["Tokens", "Components", "Variants", "Docs"], img: "/img/gallery/enid-3.webp", caption: "eNID · Component kit" },
  { title: "UX Audit & Redesign", body: "A structured review of your current product, a prioritised list of fixes, and a redesign of the screens that matter most.", tags: ["Heuristics", "Usability tests", "Roadmap", "Redesign"], img: "/img/projects/smart-health-bd.webp", caption: "Smart Health BD · Redesign" },
  { title: "Dashboard & Data UI", body: "Dashboards and admin tools that turn busy data into clear decisions, with tables, charts and filters that scale.", tags: ["Dashboards", "Charts", "Tables", "Admin"], img: "/img/projects/london-city.webp", caption: "London City · Data dashboard" },
];

export const capabilities = [
  ["Mobile apps", "Landing pages", "Brand identity", "SaaS products", "Dashboards", "E-commerce", "Web apps"],
  ["Accessibility", "Responsive layouts", "Design systems", "Prototypes", "User research", "Dev handoff", "UX audits"],
];

export const process = [
  { n: "01", kicker: "Start with the right questions", title: "Understand", body: "We define the problem, the people using your product and the outcome you want to achieve.", points: ["Project goals and scope", "User journeys and priorities", "A clear plan for the work"], img: "/img/step-understand.webp" },
  { n: "02", kicker: "Make the structure clear", title: "Explore", body: "I map the important flows and explore layouts before committing to a visual direction.", points: ["User flows and wireframes", "Content and navigation", "Early ideas to discuss"], img: "/img/step-explore.webp" },
  { n: "03", kicker: "Bring the experience to life", title: "Design", body: "I turn the agreed direction into a cohesive interface, including the details people interact with.", points: ["Polished responsive screens", "Reusable Figma components", "Interactive prototype"], img: "/img/step-design.webp" },
  { n: "04", kicker: "Get your team ready", title: "Refine & handoff", body: "We review the design together, refine the important details and prepare an organised delivery.", points: ["Feedback and refinements", "Interaction and state notes", "Developer handoff support"], img: "/img/step-handoff.webp" },
];

export const why = [
  { title: "A clear, collaborative process", body: "You know what I’m working on, why a decision matters and where your feedback fits. We stay aligned from the first conversation." },
  { title: "Consistency across every screen", body: "A shared visual language, reusable components and thoughtful details make your product feel like one connected experience." },
  { title: "A handoff your team can use", body: "Organised Figma files, responsive layouts, interactive prototypes and useful notes help developers move forward with confidence." },
];

export const testimonials = [
  {
    quote: "Delivered the first phase on time and we’re moving on to the second phase. Easy to work with.",
    name: "Pure Bullion",
    role: "Client · United States",
    project: "Website redesign",
    img: "/img/testi-pb.webp",
  },
];

export const plans = [
  { name: "Design Sprint", price: 1200, unit: "/ from", body: "One focused week to validate an idea or fix a key flow.", points: ["Workshop + research", "1 core flow designed", "Clickable prototype", "Findings report"], img: "/img/plan-sprint.webp" },
  { name: "Product Project", price: 4500, unit: "/ from", body: "A complete product or website, designed end to end.", points: ["Research to handoff", "Up to 40 screens", "Design system", "2 revision rounds", "Dev QA support"], img: "/img/plan-project.webp", popular: true },
  { name: "Design Partner", price: 3000, unit: "/ month", body: "An embedded designer for ongoing product work.", points: ["~80 hours per month", "Weekly syncs", "Priority turnaround", "Pause anytime"], img: "/img/plan-partner.webp" },
];

export const homeFaqs = [
  { q: "How do we start working together?", a: "We begin with a short call to understand your goals, users and constraints. Then I send a clear proposal with scope, timeline and price — no surprises." },
  { q: "What will I receive at the end of a project?", a: "Organised Figma files with components, responsive screens, an interactive prototype and handoff notes your developers can follow." },
  { q: "Can you improve an existing website or app?", a: "Yes. I often start with a UX audit, then redesign the screens that matter most so you see improvements quickly." },
  { q: "Do you design for both desktop and mobile?", a: "Always. Every project includes responsive layouts, and mobile apps are designed for both iOS and Android." },
  { q: "How do feedback and revisions work?", a: "We review together at each stage. Most projects include two revision rounds, and feedback is collected in one place so nothing gets lost." },
  { q: "How long does a project take?", a: "A design sprint takes one week. A full website or product usually takes 3–8 weeks, depending on scope." },
];

export const serviceFaqs = [
  { q: "How much does a project cost?", a: "Most projects land between $1,200 and $12,000 depending on scope. You get a fixed quote after a short discovery call." },
  { q: "Do you work with developers?", a: "Yes. I hand off in Figma Dev Mode with specs and notes, join a walkthrough call, and stay available for questions during the build." },
  { q: "Can you work in my existing design system?", a: "Absolutely. I can extend your current system, or clean it up first if it has grown messy." },
  { q: "What do you need from me to start?", a: "A short brief, access to any existing designs or product, and one person who can give feedback and make decisions." },
  { q: "How do payments work?", a: "Fixed-price projects are split into milestones, usually 50% to start. Design Partner plans are billed monthly." },
  { q: "Do you sign NDAs?", a: "Yes, happily. Just send it over before our first call." },
];

export const deliverables = [
  { title: "Research summary", body: "Interviews, competitor scan and the problems worth solving." },
  { title: "User flows & wireframes", body: "Mapped journeys and low-fi layouts agreed before visuals." },
  { title: "High-fidelity UI", body: "Pixel-perfect screens for desktop, tablet and mobile." },
  { title: "Design system", body: "Variables, components and auto layout, ready to scale." },
  { title: "Clickable prototype", body: "Realistic flows for testing and stakeholder demos." },
  { title: "Developer handoff", body: "Specs, assets and a walkthrough call with your team." },
];

export const principles = [
  { title: "Listen before drawing", body: "Research, interviews and data first. Pixels come after the problem is clear.", img: "/img/pr-listen.webp" },
  { title: "Design for the job", body: "Every screen should help someone finish a real task, faster and with less doubt.", img: "/img/pr-job.webp" },
  { title: "Systems over screens", body: "Reusable components and tokens so the product stays consistent as it grows.", img: "/img/pr-systems.webp" },
  { title: "Ship, then sharpen", body: "Launch the right version early, measure, and keep improving what matters.", img: "/img/pr-ship.webp" },
];

export const experience = [
  { when: "2026 — Now", title: "Independent Product Designer", where: "Remote · Worldwide", body: "Design partner for SaaS and startup teams — UX, UI and design systems.", current: true },
  { when: "2025", title: "Freelance UI/UX Designer", where: "Upwork · Fiverr · Direct", body: "Websites, mobile apps and dashboards for clients across many industries." },
  { when: "2024", title: "Started in UI/UX design", where: "Self-taught", body: "Courses, redesign challenges and real client work, built up project by project." },
  { when: "Ongoing", title: "Learning & sharing", where: "Journal · Community", body: "Writing about UX, systems and working with founders.", current: true },
];

export const toolkit = [
  { title: "Design", items: ["Figma", "FigJam", "Framer", "Adobe Illustrator", "Photoshop"] },
  { title: "Research", items: ["User interviews", "Usability testing", "Maze", "Hotjar", "Notion"] },
  { title: "Systems & handoff", items: ["Design tokens", "Auto layout", "Variants", "Dev Mode", "Storybook"] },
];

export const interests = ["Product (UI/UX) design", "Website design", "Mobile app", "Design system", "Not sure yet"];
export const budgets = ["Less than $5k", "$5k – $10k", "$10k – $20k", "$20k – $50k", "More than $50k"];
