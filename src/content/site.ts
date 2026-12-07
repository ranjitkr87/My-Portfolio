/**
 * Site configuration and content data.
 * Single source of truth for all metadata, copy, branding, and placeholders.
 */

export interface SocialLink {
  label: string;
  platform: "linkedin" | "github";
  url: string;
}

export interface SiteConfig {
  name: string;
  role: string;
  location: string;
  coordinates: string;
  agency: {
    name: string;
    url: string;
    role: string;
  };
  siteUrl: string;
  email: string;
  whatsapp: {
    phone: string;
    displayPhone: string;
    url: string;
  };
  availability: {
    month: string;
    cycleNotice: string;
  };
  hero: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    headingSuffix: string;
    subheading: string;
    primaryCtaText: string;
    primaryCtaHref: string;
    secondaryCtaText: string;
    secondaryCtaHref: string;
    takingProjectsText: string;
  };
  about: {
    badge: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    tools: string[];
    stats: Array<{
      value: string;
      label: string;
      highlight?: boolean;
    }>;
  };
  marquee: {
    items: string[];
  };
  socialLinks: SocialLink[];
  navLinks: Array<{
    label: string;
    href: string;
  }>;
  collaborators: string[];
}

export const siteConfig: SiteConfig = {
  name: "Ranjit Rajan",
  role: "Webflow & Frontend Developer",
  location: "Kochi, Kerala, India",
  coordinates: "09°58'N 76°17'E",
  agency: {
    name: "Cocaimo",
    url: "https://www.cocaimo.com",
    role: "Collaborator",
  },
  siteUrl: "https://www.ranjitkrajan.com",
  email: "ranjitkr87@gmail.com",
  whatsapp: {
    phone: "+919895311062",
    displayPhone: "+91 98953 11062",
    url: "https://wa.me/919895311062?text=Hi%20Ranjit%20Rajan%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.",
  },
  availability: {
    month: "NEXT MONTH",
    cycleNotice: "NEXT AVAILABLE CYCLE: 3 WEEKS",
  },
  hero: {
    badge: "Webflow & Frontend Developer · Kochi, India",
    headingPrefix: "I build websites that ",
    headingHighlight: "feel effortless.",
    headingSuffix: "",
    subheading:
      "Four years partnering with agencies and product teams. Clean Webflow, React, and Sanity CMS builds designed to load fast and turn visitors into conversations.",
    primaryCtaText: "See selected work",
    primaryCtaHref: "#work",
    secondaryCtaText: "Get in touch",
    secondaryCtaHref: "#cta",
    takingProjectsText: "Taking projects from ",
  },
  about: {
    badge: "About",
    heading: "Working directly, from first wireframe to launch.",
    paragraph1:
      "I'm Ranjit Rajan, a Webflow and frontend developer based in Kochi. I work directly with founders, studios, and product teams to turn Figma designs into fast, maintainable websites.",
    paragraph2:
      "I avoid bloated plugins and rigid templates. Every project is built with clean markup, sensible CMS structure, and clear handoff documentation so your team can update content without calling a developer.",
    tools: [
      "Webflow",
      "React",
      "TypeScript",
      "Sanity CMS",
      "HTML / CSS / JS",
      "Figma",
    ],
    stats: [
      {
        value: "4+ yrs",
        label: "Frontend & Webflow craft",
        highlight: true,
      },
      {
        value: "5+",
        label: "Core client industries",
        highlight: false,
      },
      {
        value: "Kochi, IN",
        label: "Working globally",
        highlight: false,
      },
    ],
  },
  marquee: {
    items: [
      "Webflow",
      "React",
      "TypeScript",
      "Sanity CMS",
      "Figma",
      "Tailwind CSS",
      "Technical SEO",
      "CMS Architecture",
    ],
  },
  socialLinks: [
    {
      label: "LinkedIn",
      platform: "linkedin",
      url: "https://www.linkedin.com/in/ranjitkr87",
    },
    {
      label: "GitHub",
      platform: "github",
      url: "https://github.com/ranjitkr87",
    },
  ],
  navLinks: [
    { label: "Projects", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#cta" },
  ],
  collaborators: [],
};

export const normalizePathname = (path: string): string => {
  if (!path || path === "/") return "/";
  return path.endsWith("/") && path.length > 1 ? path.slice(0, -1) : path;
};

export const navigateTo = (to: string): void => {
  if (typeof window === "undefined") return;

  if (/^https?:\/\//i.test(to) || to.startsWith("mailto:") || to.startsWith("tel:")) {
    window.open(to, "_blank", "noopener,noreferrer");
    return;
  }

  const hashIndex = to.indexOf("#");
  if (hashIndex !== -1) {
    const rawPath = to.slice(0, hashIndex) || "/";
    const targetPath = normalizePathname(rawPath);
    const hashId = to.slice(hashIndex + 1);
    const currentPath = normalizePathname(window.location.pathname);

    if (currentPath !== targetPath) {
      const nextUrl = targetPath === "/" ? `/#${hashId}` : `${targetPath}#${hashId}`;
      window.history.pushState({}, "", nextUrl);
      window.dispatchEvent(new CustomEvent("app:navigate", { detail: { path: targetPath } }));
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hashId);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 80);
      });
    } else {
      window.history.pushState({}, "", `#${hashId}`);
      const el = document.getElementById(hashId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
    return;
  }

  const nextPath = normalizePathname(to);
  if (nextPath !== normalizePathname(window.location.pathname)) {
    window.history.pushState({}, "", nextPath);
    window.dispatchEvent(new CustomEvent("app:navigate", { detail: { path: nextPath } }));
  }
  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
};
