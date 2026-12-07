import React from "react";
import { Integration } from "../../content/integrations.ts";
import { IntegrationLogo } from "../ui/IntegrationLogos.tsx";

export interface IntegrationCardProps {
  integration: Integration;
  isSelected?: boolean;
  onSelect?: () => void;
}

export const IntegrationCard: React.FC<IntegrationCardProps> = ({
  integration,
}) => {
  return (
    <div className="group bg-[#1A2033] border border-[#27304A] hover:border-[#8CA5FF]/60 rounded-[12px] p-6 flex flex-col justify-between transition-colors duration-200">
      <div>
        <div className="flex items-center gap-3.5 mb-4">
          <div className="w-11 h-11 rounded-[10px] bg-[#121622] border border-[#27304A] flex items-center justify-center flex-shrink-0">
            <IntegrationLogo id={integration.id} size={24} />
          </div>
          <div>
            <h3
              className="text-lg font-bold tracking-tight text-[#FAF8F4] group-hover:text-[#8CA5FF] transition-colors"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {integration.name}
            </h3>
            <span className="text-xs text-[#A8B2C8] block">
              {integration.categoryLabel}
            </span>
          </div>
        </div>

        <p className="text-sm text-[#A8B2C8] leading-relaxed">
          {integration.description}
        </p>
      </div>
    </div>
  );
};
