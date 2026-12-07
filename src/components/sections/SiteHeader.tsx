import React, { useState } from "react";
import { siteConfig, navigateTo } from "../../content/site.ts";
import { Icon } from "../ui/Icon.tsx";

const BOOKING_URL = "https://calendly.com/ranjitkr87/30min";

const bookButtonClasses =
  "items-center justify-center rounded-full bg-[#121622] px-5 py-2.5 text-xs font-bold tracking-wide text-[#FAF8F4] transition-colors duration-200 hover:bg-[#2447E5] min-h-[42px]";

export const SiteHeader: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    navigateTo(href.startsWith("#") ? `/${href}` : href);
  };

  return (
    <header className="w-full bg-[#FAF8F4]/90 backdrop-blur-md border-b border-[#E2DACD] sticky top-0 z-50">
      <div className="flex justify-between items-center w-full px-4 sm:px-6 md:px-12 max-w-7xl mx-auto h-20">
        <a
          href="/"
          onClick={(e) => handleNavClick(e, "/")}
          className="text-lg sm:text-xl font-bold tracking-tight text-[#16181D] hover:text-[#2447E5] transition-colors duration-200"
          style={{ fontFamily: "var(--font-display)" }}
          aria-label="Ranjit Rajan home"
        >
          Ranjit Rajan
        </a>

        <nav
          className="hidden lg:flex items-center space-x-8"
          aria-label="Main Navigation"
        >
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.label}
              href={`/${link.href}`}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-[#575B66] text-sm font-semibold transition-colors duration-200 hover:text-[#2447E5] py-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden lg:inline-flex ${bookButtonClasses}`}
          >
            Book a call
          </a>

          <button
            type="button"
            className="lg:hidden text-[#16181D] hover:text-[#2447E5] p-3 border border-[#9B958B] rounded-full min-w-[44px] min-h-[44px] inline-flex items-center justify-center"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            <Icon name={mobileMenuOpen ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          className="lg:hidden bg-[#FAF8F4] border-b border-[#E2DACD] px-6 py-6 flex flex-col space-y-4"
          aria-label="Mobile Navigation"
        >
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.label}
              href={`/${link.href}`}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-[#16181D] text-base font-medium py-2 hover:text-[#2447E5] transition-colors duration-200 border-b border-[#E2DACD]"
            >
              {link.label}
            </a>
          ))}

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex ${bookButtonClasses} w-full mt-2`}
          >
            Book a call
          </a>
        </nav>
      )}
    </header>
  );
};
