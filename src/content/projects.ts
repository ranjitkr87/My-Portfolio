/**
 * Projects data and detailed case study content.
 */

export interface ProjectTechnology {
  name: string;
  category: string;
  usage: string;
}

export interface ProjectChallenge {
  title: string;
  problem: string;
  solution: string;
  outcome: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  aliases?: string[];
  number: string;
  name: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  client: string;
  role: string;
  timeline: string;
  description: string;
  overview: string[];
  tags: string[];
  link: string;
  linkLabel: string;
  isExternal: boolean;
  featuredMode: "highlight-pink" | "standard-surface";
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    sources?: {
      avif?: string;
      webp?: string;
    };
  };
  metrics: ProjectMetric[];
  technologies: ProjectTechnology[];
  challenges: ProjectChallenge[];
  deliverables: string[];
}

export const projects: Project[] = [
  {
    slug: "whispering-greens",
    number: "01",
    name: "Whispering Greens",
    title: "www.whisperinggreens.com",
    tagline:
      "Fluid, nature-inspired hospitality experience built for calm conversion.",
    category: "HOSPITALITY & ECO-RESORT",
    year: "2025",
    client: "Whispering Greens, Bangalore",
    role: "Lead Webflow & Frontend Developer",
    timeline: "4 Weeks",
    description:
      "A nature-inspired website where fluid interactions, organic visuals, and understated elegance come together to create a smooth, immersive digital experience.",
    overview: [
      "Whispering Greens required a digital presence that mirrored the serenity of their luxury eco-resort in Bangalore without sacrificing mobile speed or booking clarity. Rich photography and atmospheric motion needed to coexist with effortless navigation.",
      "Working directly from Figma artboards, I engineered a custom Webflow build using Client-First class naming, GPU-composited scroll transitions, and a clean enquiry funnel designed to convert weekend retreat and event visitors.",
    ],
    tags: ["WEBFLOW", "FIGMA", "SEO ARCHITECTURE"],
    link: "https://www.whisperinggreens.com",
    linkLabel: "VIEW PROJECT",
    isExternal: true,
    featuredMode: "standard-surface",
    image: {
      src: "/images/whispering-greens.avif",
      alt: "Whispering Greens website homepage showcasing eco-resort photography, nature-inspired layout, and booking navigation",
      width: 1878,
      height: 866,
    },
    metrics: [
      { value: "60fps", label: "GPU-ONLY INTERACTIONS" },
      { value: "95+", label: "LIGHTHOUSE PERFORMANCE" },
      { value: "100%", label: "RESPONSIVE VIEWPORTS" },
    ],
    technologies: [
      {
        name: "Webflow",
        category: "Platform & Layout",
        usage:
          "Built semantic layout sections, responsive breakpoints, and native interactions without third-party animation bloat.",
      },
      {
        name: "Figma",
        category: "Design Handoff",
        usage:
          "Translated editorial spacing tokens, typography scales, and visual rhythm pixel-for-pixel from design specs.",
      },
      {
        name: "Custom CSS & JS",
        category: "Motion & Polish",
        usage:
          "Fine-tuned image reveal timings, smooth scroll anchoring, and reduced-motion fallbacks.",
      },
      {
        name: "Technical SEO",
        category: "Search Architecture",
        usage:
          "Structured heading hierarchy, descriptive alt metadata, and fast-loading AVIF/WebP imagery for local hospitality discovery.",
      },
    ],
    challenges: [
      {
        title: "Heavy Visual Storytelling vs. Mobile Load Speed",
        problem:
          "Large full-bleed resort photography threatened First Contentful Paint and mobile data performance on 4G connections.",
        solution:
          "Implemented strict responsive image sizing, modern compressed formats, eager hero preloading, and native lazy-loading for below-the-fold galleries.",
        outcome:
          "Preserved crisp full-screen editorial visuals while keeping initial load fast and responsive across mobile devices.",
      },
      {
        title: "Fluid Motion Without Layout Jank",
        problem:
          "Organic reveal animations risked triggering layout recalculations or feeling sluggish on mid-range smartphones.",
        solution:
          "Restricted Webflow IX2 and CSS transitions strictly to transform and opacity properties with hardware acceleration and prefers-reduced-motion support.",
        outcome:
          "Silky 60fps transitions with zero Cumulative Layout Shift (CLS).",
      },
      {
        title: "Balancing Brand Atmosphere with Enquiry Clarity",
        problem:
          "Immersive hospitality sites often bury booking CTAs, causing visitors to drop off before enquiring.",
        solution:
          "Anchored persistent, unobtrusive navigation cues and structured each section to guide visitors naturally toward stay and event enquiries.",
        outcome:
          "Clear conversion paths integrated seamlessly into the editorial flow.",
      },
    ],
    deliverables: [
      "Pixel-accurate Figma-to-Webflow build",
      "Client-First scalable stylesheet architecture",
      "GPU-accelerated scroll & hover interactions",
      "On-page technical SEO & metadata setup",
    ],
  },
  {
    slug: "iomovo",
    number: "02",
    name: "ioMoVo",
    title: "www.iomovo.com",
    tagline:
      "Scalable multilingual SaaS platform for enterprise digital asset management.",
    category: "ENTERPRISE SAAS · DAM",
    year: "2024",
    client: "ioMoVo Inc.",
    role: "Webflow CMS & Frontend Architect",
    timeline: "8 Weeks",
    description:
      "Developed a scalable Webflow experience for ioMoVo a digital asset management platform, featuring multilingual localization, CMS-driven content, dynamic filtering, pagination, and responsive layouts to deliver seamless navigation across a content-rich SaaS website.",
    overview: [
      "ioMoVo needed a high-throughput marketing site capable of explaining complex AI-powered Digital Asset Management workflows across global markets. The site housed dozens of product modules, industry solutions, and resource articles.",
      "I architected a modular Webflow CMS system paired with Finsweet Attributes for zero-reload filtering and pagination, alongside structured Webflow Localization so regional teams could manage translated content cleanly.",
    ],
    tags: [
      "WEBFLOW",
      "FIGMA",
      "CMS",
      "FINSWEET",
      "SEO ARCHITECTURE",
      "LOCALIZATION",
    ],
    link: "https://www.iomovo.com",
    linkLabel: "VIEW PROJECT",
    isExternal: true,
    featuredMode: "standard-surface",
    image: {
      src: "/images/iomovo.avif",
      alt: "ioMoVo SaaS website interface highlighting enterprise digital asset management workflows and product navigation",
      width: 1858,
      height: 868,
    },
    metrics: [
      { value: "MULTI", label: "REGIONAL LOCALIZATION" },
      { value: "<16ms", label: "CLIENT-SIDE CMS FILTER" },
      { value: "MODULAR", label: "COMPONENT SYSTEM" },
    ],
    technologies: [
      {
        name: "Webflow CMS",
        category: "Content Architecture",
        usage:
          "Engineered multi-reference collections for product features, solutions, integrations, and resource hubs.",
      },
      {
        name: "Finsweet Attributes",
        category: "Client-Side Logic",
        usage:
          "Powered instant multi-category filtering, live search, and seamless pagination without full-page reloads.",
      },
      {
        name: "Webflow Localization",
        category: "Internationalization",
        usage:
          "Configured locale-aware routing, hreflang tags, and adaptable layouts for varying translated copy lengths.",
      },
      {
        name: "Figma & SEO Architecture",
        category: "Design & Discovery",
        usage:
          "Converted SaaS design system tokens into reusable Webflow components with clean semantic markup and schema.",
      },
    ],
    challenges: [
      {
        title: "Navigating a Content-Heavy SaaS Catalog",
        problem:
          "With numerous integrations, solutions, and blog categories, standard Webflow pagination caused jarring page reloads and lost filter states.",
        solution:
          "Integrated Finsweet CMS Filter and CMS Load attributes with URL query-param persistence so users can combine filters and share exact views.",
        outcome:
          "Instant, zero-reload discovery across large resource and solution collections.",
      },
      {
        title: "Multilingual Text Expansion Breaking Layouts",
        problem:
          "Translated copy in non-English locales frequently exceeded English character counts, risking clipped buttons and misaligned SaaS grids.",
        solution:
          "Replaced fixed-height containers with fluid CSS Grid/Flexbox rules, min-height constraints, and locale-safe typography scaling.",
        outcome:
          "Consistent visual alignment across all localized versions without per-page manual overrides.",
      },
      {
        title: "Empowering Non-Technical Marketing Edits",
        problem:
          "The marketing team needed to launch new solution landing pages rapidly without engineering intervention.",
        solution:
          "Built a documented Client-First component library and relational CMS templates with conditional visibility controls.",
        outcome:
          "Marketing teams can publish new localized pages and resources independently.",
      },
    ],
    deliverables: [
      "Multi-collection relational Webflow CMS",
      "Finsweet live filtering, search & pagination",
      "Multilingual localization & hreflang setup",
      "Reusable SaaS UI component library",
    ],
  },
  {
    slug: "jiitak",
    aliases: ["jiitkak"],
    number: "03",
    name: "JIITAK",
    title: "www.jiitak.jp",
    tagline:
      "Bilingual digital transformation showcase for a Japan-based product studio.",
    category: "PRODUCT DEVELOPMENT · DX",
    year: "2024",
    client: "JIITAK Inc. (Japan)",
    role: "Webflow Developer",
    timeline: "6 Weeks",
    description:
      "Company website for JIITAK, a Japan-based product development and DX company. Built in Webflow from the Figma design, with a CMS-driven case-study library, a filterable blog and scroll animations.",
    overview: [
      "JIITAK builds digital products and DX platforms for Japanese enterprises. Their website needed to convey engineering rigor and Japanese design sensibility while supporting both Japanese and English audiences.",
      "I translated the Figma system into Webflow with a structured case-study CMS library, a dynamically filterable editorial blog, bilingual localization support, and choreographed scroll animations.",
    ],
    tags: [
      "WEBFLOW",
      "FIGMA",
      "CMS",
      "FINSWEET",
      "SEO ARCHITECTURE",
      "LOCALIZATION",
    ],
    link: "https://www.jiitak.jp",
    linkLabel: "VIEW PROJECT",
    isExternal: true,
    featuredMode: "standard-surface",
    image: {
      src: "/images/jiitak.avif",
      alt: "JIITAK corporate website hero in Japanese featuring digital transformation messaging and consultation button",
      width: 1847,
      height: 865,
    },
    metrics: [
      { value: "JP / EN", label: "BILINGUAL ARCHITECTURE" },
      { value: "CMS", label: "CASE STUDY & BLOG HUB" },
      { value: "100%", label: "FIGMA FIDELITY" },
    ],
    technologies: [
      {
        name: "Webflow & Localization",
        category: "Frontend & Bilingual",
        usage:
          "Engineered bilingual Japanese/English layouts with typographic rules tailored for CJK and Latin scripts.",
      },
      {
        name: "Finsweet Attributes",
        category: "Dynamic Filtering",
        usage:
          "Implemented instant tag and category filtering for the engineering blog and DX case-study library.",
      },
      {
        name: "Webflow CMS",
        category: "Structured Content",
        usage:
          "Modeled case studies, client industries, and author profiles with cross-linked references.",
      },
      {
        name: "Scroll Choreography",
        category: "Interactions",
        usage:
          "Created subtle, disciplined scroll-linked reveals matching the Japanese studio aesthetic.",
      },
    ],
    challenges: [
      {
        title: "CJK & Latin Typography Harmony",
        problem:
          "Japanese characters and English display headings have vastly different line-heights, baseline metrics, and wrapping behavior.",
        solution:
          "Configured locale-specific CSS typography rules, balanced line-heights, and proper word-break settings for Japanese copy.",
        outcome:
          "Crisp editorial hierarchy across both Japanese and English pages.",
      },
      {
        title: "Scalable Case Study & Blog Filtering",
        problem:
          "Prospective enterprise clients needed to filter DX case studies and technical blog posts by industry and capability without slow reloads.",
        solution:
          "Paired Webflow multi-reference CMS lists with Finsweet CMS Filter and dynamic empty-state handling.",
        outcome:
          "Frictionless exploration of JIITAK's portfolio and engineering insights.",
      },
      {
        title: "Cross-Time-Zone Collaboration with Design Team",
        problem:
          "Iterating quickly on detailed Figma specs required tight feedback loops and predictable class architecture.",
        solution:
          "Adopted strict Client-First naming and staged preview milestones for rapid visual QA.",
        outcome: "Zero-defect handoff matching the original Figma artboards.",
      },
    ],
    deliverables: [
      "Bilingual Japanese & English Webflow build",
      "CMS-driven case study library",
      "Filterable blog powered by Finsweet",
      "Custom scroll animations & technical SEO",
    ],
  },
  {
    slug: "cocaimo",
    number: "04",
    name: "Cocaimo",
    title: "www.cocaimo.com",
    tagline: "SEO-first agency platform engineered in React and TypeScript.",
    category: "AGENCY · FULL-STACK FRONTEND",
    year: "2026",
    client: "Cocaimo",
    role: "Lead Frontend Developer",
    timeline: "5 Weeks",
    description:
      "Website for Cocaimo, a web development and digital marketing agency based in Kochi. Built in React and TypeScript with an SEO-first structure, schema markup and full copy across 8 service and information pages.",
    overview: [
      "Cocaimo needed an agency website that demonstrated solid engineering standards—fast navigation, clean TypeScript architecture, and search-engine-ready semantics across 8 dedicated service and company pages.",
      "Built from the ground up in React and TypeScript, the site pairs modular UI components with rich JSON-LD structured data, Open Graph metadata, and clear conversion pathways for web development and growth retainers.",
    ],
    tags: ["REACT", "TYPESCRIPT", "SEO ARCHITECTURE"],
    link: "https://www.cocaimo.com",
    linkLabel: "VIEW PROJECT",
    isExternal: true,
    featuredMode: "standard-surface",
    image: {
      src: "/images/cocaimo.avif",
      alt: "Cocaimo digital agency homepage built in React and TypeScript showing web development services and primary call-to-action",
      width: 1643,
      height: 868,
    },
    metrics: [
      { value: "8 PAGES", label: "SERVICE & INFO ROUTES" },
      { value: "JSON-LD", label: "SCHEMA MARKUP NATIVE" },
      { value: "100%", label: "STRICT TYPESCRIPT" },
    ],
    technologies: [
      {
        name: "React",
        category: "UI Framework",
        usage:
          "Architected reusable page templates, interactive service modules, and snappy client-side transitions across 8 routes.",
      },
      {
        name: "TypeScript",
        category: "Type Safety",
        usage:
          "Enforced strict typed content schemas for service pages, metadata, and enquiry forms.",
      },
      {
        name: "JSON-LD & Technical SEO",
        category: "Search Optimization",
        usage:
          "Implemented Organization, Service, and WebPage schema graphs with route-level canonical and meta tags.",
      },
      {
        name: "Responsive CSS System",
        category: "Design Engineering",
        usage:
          "Delivered mobile-first layouts tuned for high readability and lead conversion.",
      },
    ],
    challenges: [
      {
        title: "SEO Crawlability in a React Application",
        problem:
          "Client-rendered React apps can struggle with route-specific metadata and rich search snippets if head tags stay static.",
        solution:
          "Implemented structured per-route title/meta management, semantic landmark elements, and comprehensive Organization + Service JSON-LD schema.",
        outcome: "Clean indexing across all 8 service and agency pages.",
      },
      {
        title: "Maintaining Consistency Across 8 Content-Rich Pages",
        problem:
          "Duplicating layouts across web development, SEO, and marketing pages quickly leads to UI drift and maintenance overhead.",
        solution:
          "Abstracted strongly-typed section primitives and centralized copy configs in TypeScript.",
        outcome:
          "Rapid copy updates and unified visual polish across the entire domain.",
      },
      {
        title: "Turning Agency Visitors into Qualified Leads",
        problem:
          "Generic contact sections fail to qualify project scope and budget upfront.",
        solution:
          "Designed clear service breakdowns paired with contextual CTAs and streamlined enquiry capture.",
        outcome: "Higher quality inbound discovery conversations for Cocaimo.",
      },
    ],
    deliverables: [
      "8-page React & TypeScript agency platform",
      "Full copywriting & information architecture",
      "Schema.org JSON-LD & Open Graph implementation",
      "Conversion-optimized enquiry flows",
    ],
  },
  {
    slug: "arbuza",
    number: "05",
    name: "ARBUZA",
    title: "www.arbuza.in",
    tagline:
      "Precision-nutrition clinical platform uniting systems biology with calm UX.",
    category: "HEALTHTECH & CLINICAL NUTRITION",
    year: "2026",
    client: "ARBUZA",
    role: "Webflow & CMS Developer",
    timeline: "4 Weeks",
    description:
      "Website for ARBUZA, a precision-nutrition practice combining systems biology with personalized clinical care. Built in Webflow from the client’s Figma design, with a refined premium look and a clear path to booking a discovery call.",
    overview: [
      "ARBUZA bridges systems biology and personalized clinical nutrition—a specialized domain that requires building immediate trust with health-conscious patients. The digital experience needed to feel authoritative, warm, and scientifically grounded.",
      "Translating the client's Figma designs into Webflow, I crafted a refined responsive layout backed by Webflow CMS for clinical programs and insights, anchored by a frictionless discovery-call booking journey.",
    ],
    tags: ["WEBFLOW", "FIGMA", "CMS", "SEO ARCHITECTURE"],
    link: "https://www.arbuza.in/",
    linkLabel: "VIEW PROJECT",
    isExternal: true,
    featuredMode: "standard-surface",
    image: {
      src: "/images/arbuza.avif",
      alt: "ARBUZA precision-nutrition homepage displaying its systems biology headline and discovery call booking button",
      width: 1882,
      height: 833,
    },
    metrics: [
      { value: "CMS", label: "MODULAR CLINICAL CONTENT" },
      { value: "DIRECT", label: "DISCOVERY CALL FLOW" },
      { value: "95+", label: "CORE WEB VITALS" },
    ],
    technologies: [
      {
        name: "Webflow",
        category: "Frontend Build",
        usage:
          "Translated editorial clinical typography, card grids, and refined spacing directly from Figma.",
      },
      {
        name: "Webflow CMS",
        category: "Dynamic Content",
        usage:
          "Structured care programs, FAQs, and clinical insights so practitioners can update offerings effortlessly.",
      },
      {
        name: "Figma",
        category: "Visual Fidelity",
        usage:
          "Preserved exact color contrast, hairline borders, and calm visual hierarchy across desktop and mobile.",
      },
      {
        name: "SEO Architecture",
        category: "Organic Reach",
        usage:
          "Built clean semantic headings and structured metadata targeting precision-nutrition search intent.",
      },
    ],
    challenges: [
      {
        title: "Communicating Complex Clinical Science Clearly",
        problem:
          "Systems biology concepts can overwhelm prospective clients if presented in dense walls of text.",
        solution:
          "Structured scannable narrative blocks, progressive disclosure FAQs, and clear visual pacing from problem to personalized care plan.",
        outcome:
          "Visitors grasp ARBUZA's methodology in seconds and move confidently toward booking.",
      },
      {
        title: "High-Trust Visual Craft Across Devices",
        problem:
          "Fine editorial typography and hairline layouts often break awkwardly between tablet and mobile viewports.",
        solution:
          "Engineered fluid type scales and responsive grid breakpoints tested across mobile, tablet, and widescreen displays.",
        outcome: "Consistent clinical polish on every screen size.",
      },
      {
        title: "Streamlining the Discovery Call Conversion Path",
        problem:
          "Patients ready to consult needed a prominent, low-friction booking trigger from any section.",
        solution:
          "Positioned contextual discovery-call CTAs at key decision moments and in persistent navigation.",
        outcome:
          "Clear, predictable conversion path from initial read to scheduled call.",
      },
    ],
    deliverables: [
      "Figma-to-Webflow responsive build",
      "Webflow CMS collections for clinical offerings",
      "Discovery-call booking funnel integration",
      "Technical SEO & performance optimization",
    ],
  },
];

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find(
    (p) => p.slug === slug || (p.aliases && p.aliases.includes(slug)),
  );
};
