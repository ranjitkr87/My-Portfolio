import React from 'react';
import type { ProcessStepItem } from '../../content/process.ts';

export interface ProcessStepProps {
  step: ProcessStepItem;
}

export const ProcessStep: React.FC<ProcessStepProps> = ({ step }) => {
  return (
    <div className="bg-[#FFFFFF] border border-[#E2DACD] rounded-[14px] p-6 sm:p-7 flex flex-col justify-between h-full shadow-sm">
      <div>
        <div className="flex items-center justify-between mb-6">
          <span
            className="w-9 h-9 rounded-full bg-[#2447E5] text-[#FAF8F4] text-xs font-bold flex items-center justify-center"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {step.number}
          </span>
          <span className="text-xs text-[#575B66] font-semibold uppercase tracking-[0.08em]">
            {step.phase}
          </span>
        </div>
        <h3
          className="text-xl font-bold text-[#16181D] mb-2.5 tracking-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {step.title}
        </h3>
        <p className="text-sm text-[#575B66] leading-relaxed">
          {step.description}
        </p>
      </div>
    </div>
  );
};
