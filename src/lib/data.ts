export type NavLink = { label: string; href: string };

export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Pages", href: "" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const menuLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const pagesMenu: NavLink[] = [
  { label: "About Us", href: "/#about" },
  { label: "Our Services", href: "/#services" },
  { label: "Case Studies", href: "/portfolio" },
  { label: "Awards", href: "/#awards" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export const tickerItems = [
  "Digital Marketing",
  "Data Security",
  "Website Development",
  "Cloud Services",
  "UI/UX Design",
  "Cybersecurity",
  "Branding",
];

export const stats = [
  { value: "280+", label: "Projects Completed" },
  { value: "14+", label: "Years of Practice" },
  { value: "96%", label: "Client Satisfaction" },
];

export type Service = {
  id: string;
  number: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    id: "ui-ux-design",
    number: "01",
    title: "UI/UX Design",
    description:
      "We design interfaces people actually enjoy using. Through research, rapid prototyping and relentless testing, we turn complex requirements into intuitive journeys that convert visitors into customers.",
    features: [
      "User research and journey mapping",
      "Wireframes and interactive prototypes",
      "Design systems and usability testing",
    ],
    image: "/images/work-1.jpg",
    imageAlt:
      "Glossy chrome and orange abstract 3D sculpture used in a UI/UX design exploration",
  },
  {
    id: "brand-identity-design",
    number: "02",
    title: "Brand Identity Design",
    description:
      "A brand is more than a logo. We build complete identity systems, strategy, mark, typography, color and voice, that make every touchpoint unmistakably yours and impossible to ignore.",
    features: [
      "Brand strategy and positioning",
      "Logo, typography and color systems",
      "Guidelines, collateral and launch kits",
    ],
    image: "/images/work-2.jpg",
    imageAlt:
      "Brand identity stationery set with cream paper, black notebooks and an orange geometric mark",
  },
  {
    id: "website-ui-ux-development",
    number: "03",
    title: "Website & UI/UX Development",
    description:
      "From marketing sites to complex web applications, we engineer fast, accessible, SEO-ready experiences with Next.js and modern tooling, pixel-perfect to the design and built to scale.",
    features: [
      "Next.js and headless CMS builds",
      "Performance, accessibility and SEO by default",
      "Motion, 3D and interactive experiences",
    ],
    image: "/images/work-3.jpg",
    imageAlt:
      "Floating laptop displaying a dark website interface with bold cream typography and orange buttons",
  },
  {
    id: "digital-product-design",
    number: "04",
    title: "Digital Product Design",
    description:
      "We partner with founders and product teams to shape MVPs and mature products alike, validating ideas quickly and shipping polished interfaces that users return to again and again.",
    features: [
      "Product strategy and discovery sprints",
      "End-to-end product interface design",
      "Design ops and scalable component libraries",
    ],
    image: "/images/work-4.jpg",
    imageAlt:
      "Abstract dark 3D ribbons with glowing orange and cream edges representing a digital product experience",
  },
];

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  tags: string[];
  description: string;
  image: string;
  imageAlt: string;
  aspect: string;
  results: string[];
};

export const projects: Project[] = [
  {
    slug: "monolith",
    title: "Monolith",
    client: "Monolith Architecture",
    year: "2025",
    tags: ["Brand Identity", "Art Direction", "Print"],
    description:
      "A brutalist identity system for an architecture studio, built around a single angular mark, an unforgiving grid and a palette of cream, black and ember orange.",
    image: "/images/work-2.jpg",
    imageAlt:
      "Brand identity flat lay for Monolith Architecture with cream stationery, black notebooks and an orange geometric M logo",
    aspect: "aspect-[4/3]",
    results: ["+62% brand recall", "3 international design awards"],
  },
  {
    slug: "nexus-audio",
    title: "Nexus Audio",
    client: "Nexus Audio",
    year: "2025",
    tags: ["3D Render", "E-commerce", "Web Design"],
    description:
      "A cinematic launch for a premium headphone brand. Sculptural 3D renders, a shader-driven product configurator and a storefront that converts twice as well as its predecessor.",
    image: "/images/work-1.jpg",
    imageAlt:
      "Glossy liquid chrome and orange abstract 3D sculpture created for the Nexus Audio product campaign",
    aspect: "aspect-[4/5] md:aspect-[3/4]",
    results: ["2.1x conversion rate", "Featured on Awwwards"],
  },
  {
    slug: "sitewer",
    title: "Sitewer",
    client: "Sitewer",
    year: "2024",
    tags: ["Web Development", "UI/UX", "SaaS"],
    description:
      "A high-performance website for a design tool startup. Oversized typography, a dark editorial layout and a component library the internal team can ship with.",
    image: "/images/work-3.jpg",
    imageAlt:
      "Floating laptop showing the Sitewer website with a dark interface, bold cream headlines and orange call-to-action buttons",
    aspect: "aspect-[4/3]",
    results: ["98 Lighthouse performance", "-38% bounce rate"],
  },
  {
    slug: "flow-state",
    title: "Flow State",
    client: "Flow State Studio",
    year: "2024",
    tags: ["Digital Experience", "Motion Design", "WebGL"],
    description:
      "An immersive digital experience for a motion studio. Flowing WebGL ribbons, scroll-driven storytelling and a portfolio that feels like the work itself.",
    image: "/images/work-4.jpg",
    imageAlt:
      "Abstract dark 3D ribbons with glowing orange and cream edges from the Flow State digital experience",
    aspect: "aspect-[4/5] md:aspect-[3/4]",
    results: ["FWA of the Day", "1.4M organic views"],
  },
];

export type Award = {
  name: string;
  organization: string;
  year: string;
  category: string;
};

export const awards: Award[] = [
  {
    name: "Site of the Day",
    organization: "Awwwards",
    year: "2025",
    category: "Digital Agency Website",
  },
  {
    name: "Best UI Design",
    organization: "CSS Design Awards",
    year: "2025",
    category: "Brand Experience",
  },
  {
    name: "FWA of the Day",
    organization: "The FWA",
    year: "2024",
    category: "Interactive Campaign",
  },
  {
    name: "Nominee, Best Visual Design",
    organization: "The Webby Awards",
    year: "2024",
    category: "Websites & Mobile Sites",
  },
  {
    name: "Honoree, Interaction Design",
    organization: "Behance",
    year: "2023",
    category: "Motion & Interaction",
  },
  {
    name: "Gold Winner",
    organization: "Horizon Interactive Awards",
    year: "2023",
    category: "Marketing Website",
  },
];

export const achievements = [
  { value: "12", label: "International awards since 2019" },
  { value: "4x", label: "Awwwards Site of the Day" },
  { value: "Top 10", label: "Digital agencies in New York, Clutch 2025" },
  { value: "18k+", label: "Satisfied customers worldwide" },
];

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: number;
  cover: string;
  coverAlt: string;
  author: { name: string; role: string; avatar?: string };
  body: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "bold-typography-wins-attention",
    title: "Why Bold Typography Wins Attention in 2026",
    excerpt:
      "Attention is the scarcest resource on the internet. Here is how oversized, confident typography turns a three-second glance into a thirty-second visit.",
    category: "Design",
    date: "2026-11-18",
    readTime: 6,
    cover: "/images/work-4.jpg",
    coverAlt:
      "Abstract dark 3D ribbons with glowing orange edges, used as the cover for an article about bold typography",
    author: {
      name: "Mara Ellison",
      role: "Creative Director",
      avatar: "/images/avatar-1.jpg",
    },
    body: [
      {
        type: "p",
        text: "The average visitor decides whether to stay on a page in under three seconds. In that window, nobody reads. They scan, they feel, and they judge. Typography is the fastest signal a brand can send, because it communicates tone before a single word is understood.",
      },
      {
        type: "h2",
        text: "Scale is a statement",
      },
      {
        type: "p",
        text: "Oversized headlines do two things at once. They tell the reader exactly what the page is about, and they project confidence. A brand willing to take up space reads as a brand that believes in what it is saying. That is why editorial, poster-like layouts have moved from portfolios into product and marketing sites.",
      },
      {
        type: "quote",
        text: "Typography is what language looks like. If you want people to listen, make it look like you mean it.",
      },
      {
        type: "h2",
        text: "Contrast does the heavy lifting",
      },
      {
        type: "p",
        text: "Bold display type only works when it has something to push against. Pair a condensed, heavy face with a quiet, highly legible body font. Use one accent color for emphasis and keep everything else restrained. Contrast in weight, size and color creates hierarchy faster than any box or border.",
      },
      {
        type: "list",
        items: [
          "Set a clear type scale with at least a 4x ratio between headline and body.",
          "Limit yourself to two families: one for display, one for reading.",
          "Use a single accent color for the words that matter most.",
          "Give headlines room to breathe; whitespace is part of the composition.",
        ],
      },
      {
        type: "h2",
        text: "Make it move, gently",
      },
      {
        type: "p",
        text: "Entrance animations should reveal type, not perform tricks. A masked slide-up on load, a subtle stagger on scroll, a letter that shifts color on hover: these are enough to make a page feel alive without slowing anyone down. Respect reduced-motion preferences and keep the headline the first thing that renders.",
      },
      {
        type: "p",
        text: "Bold typography is not a trend, it is a return to the fundamentals of graphic design applied to the web. Brands that treat words as their primary visual element will always out-shout the ones hiding behind decoration.",
      },
    ],
  },
  {
    slug: "design-systems-that-scale",
    title: "Design Systems That Scale: A Practical Guide for Startups",
    excerpt:
      "Most design systems fail because they try to be complete on day one. A pragmatic, token-first approach that grows with your product.",
    category: "Strategy",
    date: "2026-10-29",
    readTime: 8,
    cover: "/images/work-3.jpg",
    coverAlt:
      "Laptop showing a dark website interface with reusable UI components, used as the cover for an article about design systems",
    author: { name: "Daniel Reyes", role: "Head of Design" },
    body: [
      {
        type: "p",
        text: "Every startup eventually feels the pain: three shades of the same gray, four button styles, and a new designer redoing work that already exists. A design system promises to fix this, but the word 'system' scares teams into thinking they need a library of hundreds of components before they can start.",
      },
      {
        type: "h2",
        text: "Start with tokens, not components",
      },
      {
        type: "p",
        text: "Tokens are the smallest useful unit of a design system: colors, spacing, type scale, radii, shadows and motion durations. Agree on these first and bake them directly into your tooling. With modern CSS variables and utility frameworks, tokens become the single source of truth for both designers and engineers.",
      },
      {
        type: "list",
        items: [
          "Define 8 to 12 neutral colors and 1 or 2 accent colors.",
          "Use a 4 or 8 pixel spacing scale, nothing else.",
          "Limit type to a display face and a text face with 5 to 7 sizes.",
          "Name tokens by purpose (surface, muted, accent), not by value (gray-200).",
        ],
      },
      {
        type: "h2",
        text: "Build only what you use twice",
      },
      {
        type: "p",
        text: "A component earns its place in the system when it appears in a second feature. Until then, let it live in the product code. This keeps the system honest: everything in it exists because something real needed it, which also makes adoption automatic because the team already built it.",
      },
      {
        type: "quote",
        text: "A design system is not a deliverable. It is a product that serves other products, and it needs an owner, a roadmap and a feedback loop.",
      },
      {
        type: "h2",
        text: "Document decisions, not just usage",
      },
      {
        type: "p",
        text: "Most documentation explains how to use a component. The documentation that actually changes behavior explains why it exists, when not to use it and which trade-offs were made. Write those notes as you build, while the context is still fresh, and keep them next to the code so they do not rot.",
      },
      {
        type: "h2",
        text: "Measure health, not size",
      },
      {
        type: "p",
        text: "The number of components is a vanity metric. Better signals: the percentage of new screens built from system parts, the time to ship a common feature, and how often designers override defaults. Review these quarterly and prune anything that nobody uses. A small, trusted system beats a large, ignored one every time.",
      },
    ],
  },
  {
    slug: "turning-a-website-into-a-growth-engine",
    title: "From Clicks to Clients: Turning a Website Into a Growth Engine",
    excerpt:
      "Traffic is not the goal, revenue is. A framework for building websites that rank, convert and keep compounding after launch.",
    category: "Marketing",
    date: "2026-10-02",
    readTime: 5,
    cover: "/images/work-1.jpg",
    coverAlt:
      "Abstract chrome and orange 3D sculpture used as the cover for an article about websites as growth engines",
    author: { name: "Priya Nair", role: "Growth Lead" },
    body: [
      {
        type: "p",
        text: "A beautiful website that nobody finds is an expensive brochure. A website that ranks but does not convert is a leaky bucket. Growth comes from treating design, performance and search as one discipline rather than three hand-offs.",
      },
      {
        type: "h2",
        text: "Rank: be technically invisible to problems",
      },
      {
        type: "p",
        text: "Search engines reward sites that are fast, crawlable and unambiguous. Server-rendered HTML, descriptive headings, structured data, canonical URLs and a real sitemap are table stakes. Frameworks like Next.js give you most of this by default, which is exactly why we build on it.",
      },
      {
        type: "list",
        items: [
          "One clear H1 per page that names the offer in plain language.",
          "Metadata, Open Graph and structured data generated from a single source.",
          "Core Web Vitals in the green on mobile, not just on a lab test.",
          "Internal links with descriptive anchors between related pages.",
        ],
      },
      {
        type: "h2",
        text: "Convert: design the next step",
      },
      {
        type: "p",
        text: "Every page should answer three questions in order: what is this, why should I care and what do I do next. Calls to action belong above the fold, at the end of every argument and in the footer. Reduce form fields to the minimum you will actually act on, and make the primary button the most contrasted element on the screen.",
      },
      {
        type: "quote",
        text: "Your homepage is not about you. It is about the visitor's problem and the shortest path to solving it.",
      },
      {
        type: "h2",
        text: "Compound: measure, iterate, repeat",
      },
      {
        type: "p",
        text: "Launch is the midpoint, not the finish. Set up analytics that respects privacy, review search console data monthly and run small experiments on headlines, layouts and CTAs. The compounding effect of a ten percent improvement each quarter is what turns a website into a growth engine.",
      },
    ],
  },
];
