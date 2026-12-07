import React, { useState } from "react";
import {
  integrationsData,
  workflowRecipes,
  WorkflowRecipe,
  Integration,
} from "../../content/integrations.ts";
import { IntegrationCard } from "../cards/IntegrationCard.tsx";

export const IntegrationsSection: React.FC = () => {
  const [activeRecipe, setActiveRecipe] = useState<WorkflowRecipe>(
    workflowRecipes[0],
  );
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [simulatingRecipe, setSimulatingRecipe] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number | null>(null);

  // Filter integrations
  const filteredIntegrations = integrationsData.filter((item: Integration) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "automation") return item.category === "automation";
    if (activeCategory === "data") return item.category === "data";
    if (activeCategory === "auth_payments")
      return item.category === "auth" || item.category === "payments";
    return true;
  });

  const handleSimulateWorkflow = () => {
    if (simulatingRecipe) return;
    setSimulatingRecipe(true);
    setActiveStepIndex(0);

    const stepInterval = setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev === null) return 0;
        if (prev >= activeRecipe.steps.length - 1) {
          clearInterval(stepInterval);
          setTimeout(() => {
            setSimulatingRecipe(false);
            setActiveStepIndex(null);
          }, 800);
          return prev;
        }
        return prev + 1;
      });
    }, 450);
  };

  return (
    <section
      id="integrations"
      aria-labelledby="integrations-heading"
      className="w-full bg-[#121622] py-24 sm:py-28"
      data-mode="surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Section Header */}
        <div className="border-b border-[#27304A] pb-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs text-[#8CA5FF] uppercase tracking-[0.12em] font-bold block mb-3">
              Stack &amp; Integrations
            </span>
            <h2
              id="integrations-heading"
              className="text-3xl sm:text-4xl lg:text-5xl text-[#FAF8F4] font-bold tracking-tight max-w-2xl leading-[1.08]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Connecting your website to the tools you run on.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A8B2C8] max-w-md leading-relaxed">
            From headless content in Sanity to CRM syncing, gated member
            areas, and Stripe billing, everything works together cleanly.
          </p>
        </div>

        {/* Integration Category Filter Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 gap-4">
          <span className="text-xs text-[#A8B2C8] uppercase tracking-[0.08em]">
            Tools &amp; Platforms
          </span>

          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: `All (${integrationsData.length})` },
              { id: "data", label: "CMS & Databases" },
              { id: "automation", label: "Automation" },
              { id: "auth_payments", label: "Auth & Payments" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-xs px-4 py-2.5 rounded-full border transition-colors min-h-[44px] cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-[#FAF8F4] text-[#121622] border-[#FAF8F4] font-bold"
                    : "bg-[#1A2033] text-[#A8B2C8] border-[#27304A] hover:text-[#FAF8F4] hover:border-[#3D4B73]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Integrations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredIntegrations.map((item) => (
            <IntegrationCard key={item.id} integration={item} />
          ))}
        </div>

        <div className="pt-4 flex justify-start sm:justify-center">
          <a
            href="#cta"
            className="rounded-full bg-[#1A2033] border border-[#27304A] hover:border-[#8CA5FF] hover:text-[#8CA5FF] px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#FAF8F4] transition-colors"
          >
            Need a custom integration? Let&apos;s talk →
          </a>
        </div>
      </div>
    </section>
  );
};
