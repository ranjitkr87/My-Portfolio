import React, { useEffect, useRef, useState } from "react";
import { LayoutDefault } from "./layouts/LayoutDefault.tsx";
import { Hero } from "./components/sections/Hero.tsx";
import { WorkSection, ProjectDetailView } from "./components/sections/WorkSection.tsx";
import { MarqueeStrip } from "./components/sections/MarqueeStrip.tsx";
import { ServicesSection } from "./components/sections/ServicesSection.tsx";
import { IntegrationsSection } from "./components/sections/IntegrationsSection.tsx";
import { AboutSection } from "./components/sections/AboutSection.tsx";
import { ProcessSection } from "./components/sections/ProcessSection.tsx";
import { ClientsRow } from "./components/sections/ClientsRow.tsx";
import { ContactCta } from "./components/sections/ContactCta.tsx";
import { normalizePathname, siteConfig } from "./content/site.ts";
import { getProjectBySlug } from "./content/projects.ts";

const DEFAULT_TITLE =
  "Ranjit Rajan | Webflow, React & Sanity CMS Developer in Kochi, Kerala";
const DEFAULT_DESCRIPTION =
  "Ranjit Rajan is a Webflow, React, TypeScript, and Sanity CMS developer in Kochi, Kerala, India. Building fast, SEO-ready, conversion-focused websites for global brands.";
const DEFAULT_IMAGE = `${siteConfig.siteUrl}/og-image-ranjit-rajan.png`;

const setMetaTag = (selector: string, content: string) => {
  const el = document.querySelector(selector);
  if (el) el.setAttribute("content", content);
};

const setLinkHref = (selector: string, href: string) => {
  const el = document.querySelector(selector);
  if (el) el.setAttribute("href", href);
};

const extractProjectSlug = (pathname: string): string | null => {
  const normalized = normalizePathname(pathname);
  const match = normalized.match(/^\/projects\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
};

export interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath = "/" }: AppProps) {
  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window !== "undefined") {
      return normalizePathname(window.location.pathname);
    }
    return normalizePathname(initialPath);
  });

  useEffect(() => {
    const syncPath = () => {
      setPathname(normalizePathname(window.location.pathname));
    };
    const handleNavigate = (event: Event) => {
      const custom = event as CustomEvent<{ path?: string }>;
      if (custom.detail?.path) {
        setPathname(normalizePathname(custom.detail.path));
      } else {
        syncPath();
      }
    };

    window.addEventListener("popstate", syncPath);
    window.addEventListener("app:navigate", handleNavigate);
    return () => {
      window.removeEventListener("popstate", syncPath);
      window.removeEventListener("app:navigate", handleNavigate);
    };
  }, []);

  const projectSlug = extractProjectSlug(pathname);
  const activeProject = projectSlug ? getProjectBySlug(projectSlug) : undefined;
  const [routeAnnouncement, setRouteAnnouncement] = useState("");
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
    let nextAnnouncement = DEFAULT_TITLE;

    if (activeProject) {
      const pageTitle = `${activeProject.name} Case Study — ${activeProject.tags.slice(0, 3).join(", ")} | Ranjit Rajan`;
      const pageUrl = `${baseUrl}/projects/${activeProject.slug}`;
      const pageImage = `${baseUrl}${activeProject.image.src}`;

      document.title = pageTitle;
      nextAnnouncement = `Navigated to ${activeProject.name} case study`;
      setMetaTag('meta[name="description"]', activeProject.description);
      setLinkHref('link[rel="canonical"]', pageUrl);
      setLinkHref('link[rel="alternate"][hreflang="en-IN"]', pageUrl);
      setLinkHref('link[rel="alternate"][hreflang="x-default"]', pageUrl);
      setMetaTag('meta[property="og:url"]', pageUrl);
      setMetaTag('meta[property="og:title"]', pageTitle);
      setMetaTag('meta[property="og:description"]', activeProject.description);
      setMetaTag('meta[property="og:image"]', pageImage);
      setMetaTag('meta[name="twitter:title"]', pageTitle);
      setMetaTag('meta[name="twitter:description"]', activeProject.description);
      setMetaTag('meta[name="twitter:image"]', pageImage);
    } else if (projectSlug) {
      document.title = "Project Not Found | Ranjit Rajan";
      nextAnnouncement = "Project not found";
      setMetaTag('meta[name="robots"]', "noindex,follow");
    } else {
      const homeUrl = `${baseUrl}/`;
      document.title = DEFAULT_TITLE;
      nextAnnouncement = "Navigated to Ranjit Rajan portfolio home";
      setMetaTag('meta[name="robots"]', "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1");
      setMetaTag('meta[name="description"]', DEFAULT_DESCRIPTION);
      setLinkHref('link[rel="canonical"]', homeUrl);
      setLinkHref('link[rel="alternate"][hreflang="en-IN"]', homeUrl);
      setLinkHref('link[rel="alternate"][hreflang="x-default"]', homeUrl);
      setMetaTag('meta[property="og:url"]', homeUrl);
      setMetaTag('meta[property="og:title"]', DEFAULT_TITLE);
      setMetaTag('meta[property="og:description"]', DEFAULT_DESCRIPTION);
      setMetaTag('meta[property="og:image"]', DEFAULT_IMAGE);
      setMetaTag('meta[name="twitter:title"]', DEFAULT_TITLE);
      setMetaTag('meta[name="twitter:description"]', DEFAULT_DESCRIPTION);
      setMetaTag('meta[name="twitter:image"]', DEFAULT_IMAGE);
    }

    if (isFirstRender.current) {
      isFirstRender.current = false;
    } else {
      setRouteAnnouncement(nextAnnouncement);
      const mainEl = document.getElementById("main-content");
      if (mainEl) {
        mainEl.focus({ preventScroll: true });
      }
    }
  }, [activeProject, projectSlug]);

  return (
    <LayoutDefault pathname={pathname}>
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {routeAnnouncement}
      </div>
      {projectSlug ? (
        <ProjectDetailView slug={projectSlug} />
      ) : (
        <>
          <Hero />
          <WorkSection />
          <MarqueeStrip />
          <ServicesSection />
          <IntegrationsSection />
          <AboutSection />
          <ProcessSection />
          <ClientsRow />
          <ContactCta />
        </>
      )}
    </LayoutDefault>
  );
}
