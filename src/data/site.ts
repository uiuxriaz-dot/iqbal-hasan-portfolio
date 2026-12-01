export const site = {
  name: "Iqbal Hasan",
  nick: "Riaz",
  role: "UI/UX Designer",
  email: "uiuxriaz@gmail.com",
  whatsapp: "https://wa.me/8801860702149",
  call: "mailto:uiuxriaz@gmail.com?subject=Book%20a%2020-min%20intro%20call",
  year: 2026,
  location: "Dhaka, Bangladesh",
  socials: [
    { label: "Dribbble", href: "" },
    { label: "Behance", href: "" },
    { label: "LinkedIn", href: "" },
    { label: "Instagram", href: "" },
  ],
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;
