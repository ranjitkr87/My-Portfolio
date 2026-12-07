/**
 * Process steps data.
 * Exact copy and phase badges.
 */

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  phase: string;
}

export const processSection = {
  badge: "Process",
  heading: "How a typical project runs.",
};

export const processSteps: ProcessStepItem[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Aligning on goals, target audience, content structure, and technical constraints before opening an editor.",
    phase: "Discovery",
  },
  {
    number: "02",
    title: "Structure",
    description:
      "Reviewing Figma designs, defining reusable components, and mapping out CMS schemas and responsive rules.",
    phase: "Architecture",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Developing in Webflow, React, or Sanity with clean markup, thoughtful interactions, and regular staging previews.",
    phase: "Development",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "Cross-device QA, metadata and schema checks, and a clear walkthrough so your team can edit content comfortably.",
    phase: "Handoff",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "What services does Ranjit Rajan provide?",
    answer:
      "I specialize in Webflow development, Figma-to-Webflow builds, React and TypeScript frontends, Sanity CMS and Webflow CMS content modeling, Core Web Vitals speed optimization, and technical SEO architecture.",
  },
  {
    question: "Do you work with clients outside Kochi and Kerala?",
    answer:
      "Yes. While I am based in Kochi, Kerala, India, I work remotely with startups, agencies, and product companies worldwide—including teams across India, Japan, the US, and Europe.",
  },
  {
    question: "Can you migrate or build dynamic content websites with Sanity or Webflow CMS?",
    answer:
      "Yes. I architect multi-reference Webflow CMS collections with Finsweet Attributes for filtering and search, as well as headless Sanity CMS schemas connected to React and TypeScript frontends.",
  },
  {
    question: "Are your websites optimized for Google SEO and page speed?",
    answer:
      "Every build follows semantic HTML landmark structure, clean heading hierarchy, Schema.org JSON-LD markup, Open Graph tags, and lean asset delivery focused on strong Core Web Vitals.",
  },
  {
    question: "How long does a typical Webflow or frontend project take?",
    answer:
      "Most marketing and company websites launch within 3 to 6 weeks depending on page count, localization, and CMS integrations. You can share your scope through the contact form or book a 30-minute intro call.",
  },
];
