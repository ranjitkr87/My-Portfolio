import React from "react";
import { siteConfig } from "../../content/site.ts";
import { StatBlock } from "../cards/StatBlock.tsx";

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-24 sm:py-28"
      data-mode="void"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Photo */}
        <div className="lg:col-span-5">
          <div className="bg-[#F2EDE4] border border-[#E2DACD] p-3 sm:p-4 rounded-[18px] shadow-lg shadow-[#121622]/6">
            <div className="bg-[#FAF8F4] rounded-[12px] overflow-hidden aspect-[4/5]">
              <img
                src="/images/ranjit-about.avif"
                alt="Ranjit Rajan — Webflow, React, and Sanity CMS Developer based in Kochi, Kerala"
                width={960}
                height={1200}
                loading="lazy"
                className="w-full h-full object-cover"
                style={{ aspectRatio: "4/5" }}
              />
            </div>
          </div>
        </div>

        {/* Right: Text Content */}
        <div className="lg:col-span-7">
          <span className="text-xs text-[#2447E5] uppercase tracking-[0.12em] font-bold block mb-3">
            {siteConfig.about.badge}
          </span>
          <h2
            id="about-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#16181D] mb-6 leading-[1.08]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {siteConfig.about.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#16181D] mb-4 leading-relaxed max-w-2xl">
            {siteConfig.about.paragraph1}
          </p>
          <p className="text-sm sm:text-base text-[#575B66] mb-8 leading-relaxed max-w-2xl">
            {siteConfig.about.paragraph2}
          </p>

          {/* Core Toolkit */}
          <div className="mb-10">
            <span className="text-xs uppercase tracking-[0.08em] text-[#575B66] font-semibold block mb-3">
              Core toolkit
            </span>
            <div className="flex flex-wrap gap-2">
              {siteConfig.about.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full bg-[#FFFFFF] border border-[#E2DACD] px-4 py-1.5 text-xs text-[#16181D] font-semibold"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Three Clean Stat Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#E2DACD]">
            {siteConfig.about.stats.map((stat) => (
              <StatBlock
                key={stat.label}
                value={stat.value}
                label={stat.label}
                highlight={stat.highlight}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
