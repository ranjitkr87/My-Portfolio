import React, { useState } from 'react';
import { siteConfig } from '../../content/site.ts';

export const MarqueeStrip: React.FC = () => {
  const [paused, setPaused] = useState(false);
  const marqueeText = `${siteConfig.marquee.items.join('  ·  ')}  ·  `;

  return (
    <section
      aria-label="Skill capabilities marquee"
      className="w-full bg-[#121622] py-4 overflow-hidden relative flex items-center"
      data-mode="surface"
    >
      <div className="marquee-container flex-grow">
        <div
          className="marquee-track"
          style={paused ? { animationPlayState: 'paused' } : undefined}
        >
          <span
            className="text-xl sm:text-2xl font-semibold tracking-tight text-[#FAF8F4] px-3 select-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {marqueeText}
          </span>
          <span
            className="text-xl sm:text-2xl font-semibold tracking-tight text-[#FAF8F4] px-3 select-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {marqueeText}
          </span>
        </div>
        <div
          className="marquee-track"
          style={paused ? { animationPlayState: 'paused' } : undefined}
          aria-hidden="true"
        >
          <span
            className="text-xl sm:text-2xl font-semibold tracking-tight text-[#FAF8F4] px-3 select-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {marqueeText}
          </span>
          <span
            className="text-xl sm:text-2xl font-semibold tracking-tight text-[#FAF8F4] px-3 select-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {marqueeText}
          </span>
        </div>
      </div>

      <div className="relative z-10 bg-[#121622] pl-3 pr-4 sm:pr-8 border-l border-[#27304A] flex-shrink-0">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? 'Play skills marquee' : 'Pause skills marquee'}
          className="rounded-full bg-[#1A2033] border border-[#3D4B73] text-[#FAF8F4] hover:border-[#8CA5FF] px-3.5 py-1.5 text-xs font-semibold min-h-[36px] cursor-pointer transition-colors"
        >
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>
    </section>
  );
};
