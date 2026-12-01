export type Post = {
  id: string;
  title: string;
  cat: string;
  date: string;
  read: string;
  img: string;
  ex: string;
  body: string[];
};

export const posts: Post[] = [
  {
    id: "design-system-small-team",
    title: "How I build a design system a small team will actually use",
    cat: "Design Systems",
    date: "Nov 18, 2026",
    read: "9 min read",
    img: "/img/blog-network.webp",
    ex: "Most startups don’t need a 400-component library. Here is the lean, token-first setup I use to keep products consistent without slowing the team down.",
    body: ["A design system is only useful if people use it. For a small team, that means it has to be smaller, simpler and closer to the real product than most examples you see online.", "## Start with tokens, not components", "Colour, type, spacing and radius come first. When these are named well and shared between Figma and code, half of the consistency problems disappear before a single component exists.", "## Build the five components you use every day", "Button, input, card, modal and navigation cover most screens. I build these with every state — hover, focus, disabled, error — and document them on one page.", "- Name things the same in Figma and in code", "- Show real examples, not lorem ipsum", "- Keep one owner who says yes or no to new components", "## Let it grow by need", "A new component joins the system only when it appears in a third screen. That rule keeps the library small, trusted and easy to learn."],
  },
  {
    id: "scope-without-surprises",
    title: "How I scope projects so clients never get surprise invoices",
    cat: "Freelancing",
    date: "Nov 4, 2026",
    read: "5 min read",
    img: "/img/projects/mojo-blend.webp",
    ex: "A short discovery call, a written scope and a clear change process. Here is how I keep projects friendly and budgets predictable.",
    body: ["Most budget surprises come from unclear scope, not from bad clients. A little structure at the start saves everyone stress later.", "## A short discovery call", "Before quoting, I ask about goals, users, existing work and deadlines. Twenty minutes is usually enough to see the real size of the project.", "## Scope in writing", "The proposal lists every screen or flow, the number of revision rounds, and what is not included. If it isn’t written down, it isn’t in scope.", "- What we will design", "- How many revision rounds", "- What happens when something new comes up", "## A friendly change process", "New ideas are welcome. They get a quick estimate before any work starts, so the client always decides with the full picture."],
  },
  {
    id: "dark-mode-guide",
    title: "Dark mode is not just inverted colours: a practical guide",
    cat: "UI Design",
    date: "Oct 26, 2026",
    read: "7 min read",
    img: "/img/hero-shot.webp",
    ex: "Pure black, harsh contrast and lost hierarchy are the usual mistakes. This is how I design dark interfaces that stay readable.",
    body: ["Flipping white to black is the fastest way to a tiring dark mode. Good dark interfaces need their own decisions.", "## Avoid pure black", "Use a very dark tinted grey as the base. It reduces harsh contrast and lets you show depth with slightly lighter surfaces.", "## Elevation with lightness", "In light mode, shadows show depth. In dark mode, higher surfaces get a little lighter instead.", "## Desaturate your accents", "Bright brand colours can vibrate on dark backgrounds. Soften them a little and check contrast again.", "- Body text around 85–90% white", "- Borders at low opacity", "- Test on a real phone at night"],
  },
  {
    id: "ux-audit-checklist",
    title: "A practical UX audit checklist for SaaS products",
    cat: "UX Design",
    date: "Oct 12, 2026",
    read: "6 min read",
    img: "/img/projects/oxton.webp",
    ex: "The exact questions I ask in the first week of a redesign, and how to turn the answers into a prioritised roadmap.",
    body: ["A UX audit is not a list of opinions. It is a structured way to find where users lose time, trust or motivation, and to rank those problems by business impact.", "## Start with the goals", "Before opening any screen, write down the three outcomes the product must drive, such as activation, retention or revenue. Every finding later gets scored against these.", "## Walk the critical journeys", "Pick the two or three journeys that matter most and walk them as a new user would. Note every hesitation, dead end and unclear label.", "- Is the next action always obvious?", "- Can a keyboard-only user complete the task?", "- Does the interface explain errors in plain language?", "## Prioritise and share", "Score each issue by impact and effort, then present a short roadmap. Teams act on five clear fixes far more than on fifty observations."],
  },
  {
    id: "design-systems-small-teams",
    title: "Design systems for small teams: start small, scale smart",
    cat: "Design Systems",
    date: "Sep 28, 2026",
    read: "5 min read",
    img: "/img/projects/tandem.webp",
    ex: "You do not need a hundred components. Here is the minimum system that keeps products consistent and fast to build.",
    body: ["Small teams often skip design systems because they sound expensive. In practice, a tiny system pays back within weeks.", "## The minimum viable system", "Start with colour tokens, a type scale, spacing and five components: button, input, card, modal and navigation. Document usage in one page.", "## Keep design and code in sync", "Name tokens the same in Figma and in code. When a name changes in one place, change it in the other the same day.", "- Audit what already exists", "- Consolidate duplicates", "- Document with real examples", "## Grow by need", "Add a component only when it appears in a third screen. This prevents a bloated library nobody trusts."],
  },
  {
    id: "accessible-by-default",
    title: "Accessible by default: WCAG habits every designer should have",
    cat: "UI Design",
    date: "Sep 9, 2026",
    read: "7 min read",
    img: "/img/blog-cube.webp",
    ex: "Contrast, focus states, labels and motion: small design decisions that make products usable for everyone.",
    body: ["Accessibility is a design quality, not a late-stage checklist. Building the habits early is cheaper and produces better products for all users.", "## Contrast and type", "Aim for at least 4.5:1 contrast for body text and 3:1 for large text and interface components. Never rely on colour alone to convey meaning.", "## Focus and keyboard", "Every interactive element needs a visible focus state and a logical tab order. Test your design by navigating with only the keyboard.", "## Respect motion", "Offer a way to reduce or pause animation, and honour the reduced-motion setting. Smooth does not have to mean constant.", "- Provide text alternatives for images", "- Label every form field visibly", "- Announce page changes to assistive tech"],
  },
  {
    id: "motion-that-converts",
    title: "Motion that helps: using animation without hurting conversion",
    cat: "UI Design",
    date: "Aug 21, 2026",
    read: "4 min read",
    img: "/img/blog-phone.webp",
    ex: "How to use scroll, depth and micro-interactions to guide attention while keeping pages fast and accessible.",
    body: ["Great motion explains what is happening and where to look next. Bad motion distracts, slows pages and excludes people.", "## Purposeful movement", "Use animation to show cause and effect: a card lifting on hover, a section revealing in order, a page transition that keeps context.", "## Performance first", "Animate transforms and opacity, keep scenes lightweight and test on mid-range phones. A smooth 60fps beats a spectacular 20fps.", "## Give people control", "Offer a pause or reduce-motion option and make sure nothing important depends on animation alone."],
  },
];

export const blogCats = ["All", "UX Design", "UI Design", "Design Systems", "Freelancing"] as const;
export const getPost = (id: string) => posts.find((p) => p.id === id);
