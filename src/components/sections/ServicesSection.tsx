import React from "react";
import { services, servicesSection } from "../../content/services.ts";
import { ServiceCard } from "../cards/ServiceCard.tsx";
import { Button } from "../ui/Button.tsx";

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="w-full bg-[#F2EDE4] text-[#16181D] py-24 sm:py-28 border-b border-[#E2DACD]"
      data-mode="paper"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Header (4 cols) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <span className="text-xs uppercase tracking-[0.12em] text-[#2447E5] font-bold block mb-3">
              {servicesSection.badge}
            </span>
            <h2
              id="services-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08] text-[#16181D] mb-5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {servicesSection.heading}
            </h2>
            <p className="text-base text-[#575B66] max-w-sm mb-8 leading-relaxed">
              {servicesSection.subheading}
            </p>
            <Button variant="paper-black" href={servicesSection.ctaHref}>
              {servicesSection.ctaText}
            </Button>
          </div>

          {/* Editorial Ruled List (8 cols) */}
          <div className="lg:col-span-8 border-t border-[#E2DACD]">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
