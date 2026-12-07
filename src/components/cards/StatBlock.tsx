import React from 'react';

export interface StatBlockProps {
  value: string;
  label: string;
  highlight?: boolean;
}

export const StatBlock: React.FC<StatBlockProps> = ({
  value,
  label,
  highlight = false,
}) => {
  return (
    <div
      className={`border-t-2 pt-4 ${
        highlight ? 'border-[#2447E5]' : 'border-[#E2DACD]'
      }`}
    >
      <span
        className="text-3xl sm:text-4xl font-bold text-[#16181D] block leading-none mb-2 tracking-tight"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {value}
      </span>
      <span className="text-xs text-[#575B66] font-medium">
        {label}
      </span>
    </div>
  );
};
