import React from "react";
import { siteConfig, normalizePathname } from "../../content/site.ts";
import { projects, getProjectBySlug } from "../../content/projects.ts";
import { services } from "../../content/services.ts";
import { faqItems } from "../../content/process.ts";

/**
 * Keep contact details in the schema ONLY if they are also visible on the page.
 */
const INCLUDE_CONTACT_IN_SCHEMA = true;

const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
const pageUrl = `${baseUrl}/`; // must match the <link rel="canonical"> exactly

const ids = {
  website: `${baseUrl}/#website`,
  webpage: `${baseUrl}/#webpage`,
  person: `${baseUrl}/#person`,
  service: `${baseUrl}/#service`,
  projects: `${baseUrl}/#projects`,
  image: `${baseUrl}/#primaryimage`,
};

// Make sure this file exists in /public/images (jpg fallback of the hero photo)
const heroImageUrl = `${baseUrl}/images/ranjit-hero.jpg`;

const isEmpty = (v: unknown): boolean =>
  v === undefined ||
  v === null ||
  v === "" ||
  (Array.isArray(v) && v.length === 0) ||
  (typeof v === "object" &&
    v !== null &&
    !Array.isArray(v) &&
    Object.keys(v as object).length === 0);

/** Recursively removes undefined, empty strings, empty arrays and empty objects. */
const compact = (value: unknown): unknown => {
  if (Array.isArray(value)) {
    return value.map(compact).filter((v) => !isEmpty(v));
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      const cleaned = compact(val);
      if (!isEmpty(cleaned)) out[key] = cleaned;
    }
    return out;
  }
  return value;
};

const isHttpUrl = (u?: string): boolean => !!u && /^https?:\/\//i.test(u);

const absoluteUrl = (link?: string): string | undefined => {
  if (!link || link.startsWith("#") || link.includes("[")) return undefined;
  if (isHttpUrl(link)) return link;
  return `${baseUrl}${link.startsWith("/") ? "" : "/"}${link}`;
};

const address = {
  "@type": "PostalAddress",
  addressLocality: "Kochi",
  addressRegion: "Kerala",
  addressCountry: "IN",
};

export const buildJsonLdGraph = (pathname = "/") => {
  const email = INCLUDE_CONTACT_IN_SCHEMA ? siteConfig.email : undefined;
  const telephone = INCLUDE_CONTACT_IN_SCHEMA
    ? siteConfig.whatsapp?.phone
    : undefined;

  const sameAs = siteConfig.socialLinks
    .map((s) => s.url)
    .filter((u) => isHttpUrl(u));

  const normalized = normalizePathname(pathname);
  const projectMatch = normalized.match(/^\/projects\/([^/]+)$/);
  const activeProject = projectMatch
    ? getProjectBySlug(decodeURIComponent(projectMatch[1]))
    : undefined;

  const personNode = {
    "@type": "Person",
    "@id": ids.person,
    name: siteConfig.name,
    alternateName: ["Ranjit K Rajan", "Ranjit Kumar Rajan"],
    jobTitle: siteConfig.role,
    description: siteConfig.about.paragraph1,
    image: { "@id": ids.image },
    url: pageUrl,
    email,
    telephone,
    knowsAbout: [
      "Webflow",
      "Webflow Development",
      "Webflow CMS",
      "Figma to Webflow",
      "Sanity CMS",
      "React",
      "TypeScript",
      "Frontend Development",
      "Finsweet Attributes",
      "Technical SEO",
      "Core Web Vitals",
      "Responsive Web Design",
    ],
    homeLocation: {
      "@type": "Place",
      name: "Kochi, Kerala, India",
      address,
    },
    address,
    sameAs,
  };

  if (activeProject) {
    const projectUrl = `${baseUrl}/projects/${activeProject.slug}`;
    const projectImageUrl = `${baseUrl}${activeProject.image.src}`;

    const projectGraph = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": ids.website,
          url: pageUrl,
          name: `${siteConfig.name} — ${siteConfig.role}`,
          inLanguage: "en-IN",
          publisher: { "@id": ids.person },
        },
        personNode,
        {
          "@type": "WebPage",
          "@id": `${projectUrl}#webpage`,
          url: projectUrl,
          name: `${activeProject.name} Case Study | ${siteConfig.name}`,
          description: activeProject.description,
          isPartOf: { "@id": ids.website },
          inLanguage: "en-IN",
          breadcrumb: { "@id": `${projectUrl}#breadcrumb` },
          mainEntity: { "@id": `${projectUrl}#casestudy` },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${projectUrl}#breadcrumb`,
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: pageUrl,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Projects",
              item: `${baseUrl}/#work`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: activeProject.name,
              item: projectUrl,
            },
          ],
        },
        {
          "@type": "CreativeWork",
          "@id": `${projectUrl}#casestudy`,
          name: activeProject.name,
          headline: `${activeProject.name} — ${activeProject.tagline}`,
          description: activeProject.description,
          image: projectImageUrl,
          url: projectUrl,
          sameAs: absoluteUrl(activeProject.link),
          keywords: activeProject.tags.join(", "),
          creator: { "@id": ids.person },
          datePublished: `${activeProject.year}-01-01`,
        },
      ],
    };

    return compact(projectGraph);
  }

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: pageUrl,
        name: `${siteConfig.name} — ${siteConfig.role}`,
        description: `Fast, responsive Webflow, React, and Sanity CMS websites built with clean code by ${siteConfig.name} in Kochi, Kerala.`,
        inLanguage: "en-IN",
        publisher: { "@id": ids.person },
      },
      {
        "@type": "ProfilePage",
        "@id": ids.webpage,
        url: pageUrl,
        name: `${siteConfig.name} | Webflow, React & Sanity CMS Developer in Kochi, Kerala`,
        isPartOf: { "@id": ids.website },
        mainEntity: { "@id": ids.person },
        about: { "@id": ids.person },
        primaryImageOfPage: { "@id": ids.image },
        inLanguage: "en-IN",
        dateModified: new Date().toISOString(),
      },
      {
        "@type": "ImageObject",
        "@id": ids.image,
        url: heroImageUrl,
        contentUrl: heroImageUrl,
        caption: `${siteConfig.name}, ${siteConfig.role} in Kochi, Kerala`,
      },
      personNode,
      {
        "@type": "ProfessionalService",
        "@id": ids.service,
        name: `${siteConfig.name} — Webflow, React & Sanity CMS Development`,
        url: pageUrl,
        image: { "@id": ids.image },
        email,
        telephone,
        address,
        founder: { "@id": ids.person },
        areaServed: [
          { "@type": "City", name: "Kochi" },
          { "@type": "State", name: "Kerala" },
          { "@type": "Country", name: "India" },
          "Worldwide",
        ],
        serviceType: services.map((s) => s.title),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Core Services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.title,
              description: s.description,
              provider: { "@id": ids.service },
            },
          })),
        },
      },
      {
        "@type": "ItemList",
        "@id": ids.projects,
        name: "Featured Projects",
        itemListElement: projects.map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "CreativeWork",
            name: p.name,
            description: p.description,
            url: `${baseUrl}/projects/${p.slug}`,
            sameAs: absoluteUrl(p.link),
            creator: { "@id": ids.person },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${baseUrl}/#faq`,
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return compact(graph);
};

/** Escape "<" so content can never close the script tag early. */
const serialize = (data: unknown): string =>
  JSON.stringify(data).replace(/</g, "\\u003c");

export const JsonLd: React.FC<{ pathname?: string }> = ({ pathname = "/" }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: serialize(buildJsonLdGraph(pathname)) }}
  />
);
