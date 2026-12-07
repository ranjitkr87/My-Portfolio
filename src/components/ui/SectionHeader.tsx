import React from 'react';

export interface SectionHeaderProps {
  badge: string;
  title: string;
  meta?: string;
  badgeBg?: 'transparent' | 'lime';
  id?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  meta,
  badgeBg = 'transparent',
  id,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col md:flex-row md:items-end justify-between border-b border-[#E2DACD] pb-6 mb-12 ${className}`}
    >
      <div>
        {badgeBg === 'lime' ? (
          <span className="text-xs uppercase tracking-[0.12em] text-[#FAF8F4] bg-[#2447E5] px-2.5 py-0.5 inline-block font-bold mb-3 rounded-[4px]">
            {badge}
          </span>
        ) : (
          <span className="text-xs uppercase tracking-[0.12em] text-[#2447E5] font-bold block mb-2.5">
            {badge}
          </span>
        )}
        <h2
          id={id}
          className="font-bold tracking-tight text-3xl sm:text-4xl md:text-5xl text-[#16181D] leading-[1.08]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {title}
        </h2>
      </div>
      {meta && (
        <div className="mt-4 md:mt-0 text-xs text-[#575B66] tracking-[0.06em] uppercase font-medium">
          {meta}
        </div>
      )}
    </div>
  );
};
