import React from 'react';
import { processSteps, processSection, faqItems } from '../../content/process.ts';
import { ProcessStep } from '../cards/ProcessStep.tsx';

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="w-full bg-[#F2EDE4] py-24 sm:py-28 border-y border-[#E2DACD]"
      data-mode="paper"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Section Header */}
        <div className="border-b border-[#E2DACD] pb-6 mb-12 sm:mb-14">
          <span className="text-xs text-[#2447E5] uppercase tracking-[0.12em] font-bold block mb-2.5">
            {processSection.badge}
          </span>
          <h2
            id="process-heading"
            className="text-3xl sm:text-4xl lg:text-5xl text-[#16181D] font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {processSection.heading}
          </h2>
        </div>

        {/* Four Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {processSteps.map((step) => (
            <ProcessStep key={step.number} step={step} />
          ))}
        </div>

        {/* Common Questions (Visible FAQ matching FAQPage JSON-LD) */}
        <div className="pt-14 border-t border-[#E2DACD] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4">
            <span className="text-xs text-[#2447E5] uppercase tracking-[0.12em] font-bold block mb-2.5">
              FAQ
            </span>
            <h3
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#16181D] mb-3"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Common questions
            </h3>
            <p className="text-sm text-[#575B66] leading-relaxed">
              Quick answers about Webflow builds, Sanity CMS, SEO readiness,
              and working together from Kochi or remotely.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="group bg-[#FFFFFF] border border-[#E2DACD] rounded-[12px] px-6 py-4 open:border-[#2447E5]/40 transition-colors"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-sm sm:text-base font-bold text-[#16181D] select-none">
                  <span>{item.question}</span>
                  <span
                    className="text-[#2447E5] text-lg leading-none transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 pt-3 border-t border-[#E2DACD]/70 text-sm text-[#575B66] leading-relaxed">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
