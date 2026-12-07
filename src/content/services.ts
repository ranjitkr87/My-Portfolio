/**
 * Services data.
 * Exact copy and badges matching design specifications.
 */

export interface Service {
  id: string;
  number: string;
  capabilityLabel: string;
  title: string;
  description: string;
  tags?: string[];
  footerBadge?: string;
  spanTwoColumns?: boolean;
}

export const servicesSection = {
  badge: "Services",
  heading: "Built with care, structured to last.",
  subheading:
    "Whether it's a marketing site in Webflow or a custom React frontend backed by Sanity, the focus stays on clarity, speed, and clean maintainability.",
  ctaText: "Book an intro call",
  ctaHref: "#cta",
};

export const services: Service[] = [
  {
    id: "webflow-custom",
    number: "01",
    capabilityLabel: "Development",
    title: "Webflow & Custom Websites",
    description:
      "Translating Figma layouts into responsive, well-structured Webflow and React builds. Organized class naming, thoughtful motion, and custom JavaScript where native controls stop.",
    tags: ["Figma to Webflow", "Client-First", "React & TypeScript"],
    spanTwoColumns: true,
  },
  {
    id: "speed-performance",
    number: "02",
    capabilityLabel: "Performance",
    title: "Speed & Optimization",
    description:
      "Lean asset delivery, clean DOM structure, and careful script budgeting so pages load quickly even on average mobile connections.",
    footerBadge: "Core Web Vitals focused",
    spanTwoColumns: false,
  },
  {
    id: "seo-ready",
    number: "03",
    capabilityLabel: "Search Readiness",
    title: "SEO-Ready Foundation",
    description:
      "Semantic heading hierarchy, clean URLs, Open Graph metadata, and structured JSON-LD schema baked directly into the build from day one.",
    footerBadge: "Semantic HTML & Schema",
    spanTwoColumns: false,
  },
  {
    id: "cms-dynamic-content",
    number: "04",
    capabilityLabel: "Content Systems",
    title: "Dynamic Content through CMS",
    description:
      "Flexible content models and multi-reference collections built with Sanity CMS and Webflow CMS, giving marketing and editorial teams full publishing control.",
    footerBadge: "Editorial handoff",
    tags: ["Sanity CMS", "Webflow Collections", "Content Modeling"],
    spanTwoColumns: true,
  },
];
