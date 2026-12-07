import React, { useState } from "react";

interface ClientLogo {
  name: string;
  tag: string;
  link: string;
  external: boolean;
}

const clients: ClientLogo[] = [
  { name: "Arbuza", tag: "HEALTHCARE", link: "https://www.arbuza.in", external: true },
  { name: "Aixe Labs", tag: "AI STUDIO", link: "https://aixelabs.com/", external: true },
  { name: "Cocaimo Studio", tag: "AGENCY", link: "https://www.cocaimo.com", external: true },
  { name: "Lumino Consultancy", tag: "ADVISORY", link: "https://luminoconsultancy.com/", external: true },
  { name: "JIITAK", tag: "DX · JAPAN", link: "https://www.jiitak.jp", external: true },
  { name: "ioMoVo", tag: "SAAS DAM", link: "https://www.iomovo.com", external: true },
  { name: "Whispering Greens", tag: "HOSPITALITY", link: "https://www.whisperinggreens.com", external: true },
];

const ClientMarqueeTrack: React.FC<{
  trackId: string;
  ariaHidden?: boolean;
  paused?: boolean;
}> = ({ trackId, ariaHidden = false, paused = false }) => (
  <div
    className="marquee-track flex items-center shrink-0"
    style={paused ? { animationPlayState: "paused" } : undefined}
    aria-hidden={ariaHidden || undefined}
  >
    {clients.map((client) => {
      const isCocaimo = client.name.includes("Cocaimo");
      return (
        <div
          key={`${trackId}-${client.name}`}
          className="px-8 sm:px-12 py-4 border-r border-[#E2DACD] flex items-center whitespace-nowrap"
        >
          <a
            href={client.link}
            target={client.external ? "_blank" : undefined}
            rel={client.external ? "noopener noreferrer" : undefined}
            tabIndex={ariaHidden ? -1 : undefined}
            className={`group text-lg sm:text-2xl font-semibold tracking-tight transition-colors duration-200 inline-flex items-center gap-2 ${
              isCocaimo
                ? "text-[#2447E5] hover:text-[#16181D]"
                : "text-[#575B66] hover:text-[#2447E5]"
            }`}
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span>{client.name}</span>
            {client.external && (
              <span className="text-xs opacity-75 group-hover:opacity-100 transition-opacity">
                ↗
              </span>
            )}
          </a>
        </div>
      );
    })}
  </div>
);

export const ClientsRow: React.FC = () => {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Clients and Collaborators"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-20 sm:py-24"
      data-mode="void"
    >
      <div className="pb-6 flex flex-wrap justify-between items-center gap-4">
        <span className="text-xs text-[#2447E5] uppercase tracking-[0.12em] font-bold">
          Clients &amp; Collaborators
        </span>
        <div className="flex items-center gap-4">
          <span className="text-xs text-[#575B66] font-medium">
            Teams and studios I&apos;ve built with
          </span>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? "Play client logos marquee" : "Pause client logos marquee"}
            className="text-xs font-semibold px-3.5 py-1.5 rounded-full border border-[#9B958B] text-[#16181D] hover:bg-[#F2EDE4] transition-colors min-h-[36px] cursor-pointer"
          >
            {paused ? "Play marquee" : "Pause marquee"}
          </button>
        </div>
      </div>

      {/* Subtle Wordmark Marquee */}
      <div className="w-full border-y border-[#E2DACD] bg-[#FFFFFF]/60 py-2 overflow-hidden relative">
        <div className="marquee-container flex hover:[&_.marquee-track]:[animation-play-state:paused]">
          <ClientMarqueeTrack trackId="track1" paused={paused} />
          <ClientMarqueeTrack trackId="track2" ariaHidden paused={paused} />
        </div>
      </div>
    </section>
  );
};
