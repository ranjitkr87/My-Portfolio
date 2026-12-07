import React from "react";
import { siteConfig, navigateTo } from "../../content/site.ts";
import { projects } from "../../content/projects.ts";
import { Icon } from "../ui/Icon.tsx";

const BOOKING_URL = "https://calendly.com/ranjitkr87/30min";

export const SiteFooter: React.FC = () => {
  const handleInternalClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    to: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo(to);
  };

  return (
    <footer
      className="w-full bg-[#121622] text-[#FAF8F4]"
      data-mode="surface"
    >
      <div className="w-full px-4 sm:px-6 md:px-12 pt-16 pb-10 max-w-7xl mx-auto">
        {/* Top 4-Column Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#27304A]">
          {/* Col 1: Brand & Studio Identity (4 cols) */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <a
              href="/"
              onClick={(e) => handleInternalClick(e, "/")}
              className="text-xl sm:text-2xl font-bold tracking-tight text-[#FAF8F4] hover:text-[#8CA5FF] transition-colors duration-200 inline-block w-fit"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Ranjit Rajan
            </a>
            <p className="text-sm text-[#A8B2C8] max-w-sm leading-relaxed">
              Webflow &amp; Frontend Developer building fast, maintainable
              websites, Sanity CMS architectures, and React applications.
            </p>
            <div className="pt-1 text-xs">
              <p className="text-[#A8B2C8]">
                {siteConfig.location}
              </p>
            </div>
          </div>

          {/* Col 2: Site Navigation (2 cols) */}
          <div className="lg:col-span-2">
            <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#8CA5FF] block mb-4">
              Navigation
            </span>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Projects", href: "/#work" },
                { label: "Services", href: "/#services" },
                { label: "Stack & Tools", href: "/#integrations" },
                { label: "About", href: "/#about" },
                { label: "Process", href: "/#process" },
                { label: "Contact", href: "/#cta" },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleInternalClick(e, item.href)}
                    className="text-[#A8B2C8] hover:text-[#FAF8F4] transition-colors inline-block py-1.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Case Studies (3 cols) */}
          <div className="lg:col-span-3">
            <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#8CA5FF] block mb-4">
              Case Studies
            </span>
            <ul className="space-y-2.5 text-sm">
              {projects.map((project) => (
                <li key={project.slug}>
                  <a
                    href={`/projects/${project.slug}`}
                    onClick={(e) =>
                      handleInternalClick(e, `/projects/${project.slug}`)
                    }
                    className="text-[#A8B2C8] hover:text-[#FAF8F4] transition-colors inline-flex items-center gap-2 py-1.5"
                  >
                    <span className="text-xs text-[#8E99B4]">{project.number}</span>
                    <span>{project.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Direct Contact & Socials (3 cols) */}
          <div className="lg:col-span-3 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#8CA5FF] block mb-4">
                Get in touch
              </span>
              <div className="space-y-2.5 text-sm">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="block text-[#FAF8F4] hover:text-[#8CA5FF] transition-colors"
                >
                  {siteConfig.email}
                </a>
                <a
                  href={siteConfig.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#A8B2C8] hover:text-[#FAF8F4] transition-colors"
                >
                  WhatsApp: {siteConfig.whatsapp.displayPhone}
                </a>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#8CA5FF] hover:text-[#FAF8F4] font-semibold pt-1 transition-colors"
                >
                  <span>Book a 30-min call</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {siteConfig.socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target={link.url.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.url.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-label={link.label}
                  className="w-11 h-11 rounded-full bg-[#1A2033] border border-[#27304A] hover:border-[#8CA5FF] text-[#A8B2C8] hover:text-[#FAF8F4] flex items-center justify-center transition-colors duration-200"
                >
                  <Icon name={link.platform} size={17} />
                </a>
              ))}
              <a
                href={siteConfig.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-11 h-11 rounded-full bg-[#1A2033] border border-[#27304A] hover:border-[#8CA5FF] text-[#A8B2C8] hover:text-[#FAF8F4] flex items-center justify-center transition-colors duration-200"
              >
                <Icon name="whatsapp" size={17} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Meta Strip */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-[#A8B2C8]">
          <p>
            © 2026 Ranjit Rajan · Kochi, Kerala
          </p>
          <a
            href="/#hero"
            onClick={(e) => handleInternalClick(e, "/#hero")}
            className="text-[#A8B2C8] hover:text-[#FAF8F4] transition-colors inline-flex items-center gap-1.5"
          >
            <span>Back to top</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
