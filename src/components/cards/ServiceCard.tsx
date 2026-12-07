import React from 'react';
import type { Service } from '../../content/services.ts';

export interface ServiceCardProps {
  service: Service;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className="py-8 sm:py-10 px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-[12px] border-b border-[#E2DACD] hover:bg-[#FAF8F4]/80 transition-colors duration-200 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start">
      <div className="sm:col-span-2 flex items-center gap-3">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FAF8F4] border border-[#E2DACD] text-xs font-bold text-[#2447E5]">
          {service.number}
        </span>
        <span className="text-xs text-[#575B66] sm:hidden">
          {service.capabilityLabel}
        </span>
      </div>

      <div className="sm:col-span-10">
        <span className="hidden sm:block text-xs uppercase tracking-[0.1em] text-[#575B66] font-semibold mb-1.5">
          {service.capabilityLabel}
        </span>
        <h3
          className="text-2xl sm:text-3xl font-bold text-[#16181D] mb-3 tracking-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {service.title}
        </h3>
        <p className="text-sm sm:text-base text-[#575B66] leading-relaxed max-w-2xl mb-4">
          {service.description}
        </p>

        {(service.tags || service.footerBadge) && (
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#16181D]">
            {service.tags?.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-[#FFFFFF] border border-[#E2DACD] rounded-full text-[#16181D]"
              >
                {tag}
              </span>
            ))}
            {service.footerBadge && !service.tags && (
              <span className="text-[#575B66] font-medium">· {service.footerBadge}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
