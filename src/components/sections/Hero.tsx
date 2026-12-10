import React from "react";
import { siteConfig } from "../../content/site.ts";
import { Button } from "../ui/Button.tsx";

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      aria-label="Hero Introduction"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-14 sm:pt-20 pb-20 sm:pb-28"
      data-mode="void"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Column (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-start">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F2EDE4] border border-[#E2DACD] text-xs font-semibold text-[#16181D] w-fit mb-7">
            <span>{siteConfig.hero.badge}</span>
          </div>

          <h1
            className="text-4xl sm:text-6xl lg:text-[74px] leading-[1.03] tracking-[-0.03em] font-bold text-[#16181D] mb-7"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {siteConfig.hero.headingPrefix}
            <span className="text-[#2447E5]">
              {siteConfig.hero.headingHighlight}
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#575B66] max-w-[54ch] leading-relaxed mb-10">
            {siteConfig.hero.subheading}
          </p>

          {/* Buttons Group */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <Button variant="primary" href={siteConfig.hero.primaryCtaHref}>
              {siteConfig.hero.primaryCtaText}
            </Button>
            <Button variant="outline" href={siteConfig.hero.secondaryCtaHref}>
              {siteConfig.hero.secondaryCtaText}
            </Button>
          </div>

          {/* Quiet Editorial Meta Line */}
          <div className="pt-6 border-t border-[#E2DACD] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#575B66]">
            <span>Webflow · React · TypeScript · Sanity CMS · Figma</span>
          </div>
        </div>

        {/* Right Column (5 cols) */}
        <div className="lg:col-span-5">
          <figure className="m-0 bg-[#F2EDE4] border border-[#E2DACD] p-3 sm:p-4 rounded-[18px] shadow-xl shadow-[#121622]/8">
            <div className="bg-[#FAF8F4] rounded-[12px] overflow-hidden aspect-[4/5]">
              <img
                src="/images/ranjit-hero.avif"
                alt="Portrait of Ranjit Rajan, Webflow and frontend developer in Kochi, Kerala"
                width={960}
                height={1200}
                loading="eager"
                className="w-full h-full object-cover"
                style={{ aspectRatio: "4/5" }}
              />
            </div>
            <figcaption className="hidden mt-3 px-1 flex items-center justify-between text-xs font-medium text-[#575B66]">
              <span>Ranjit Rajan</span>
              <span>Kochi, Kerala</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
