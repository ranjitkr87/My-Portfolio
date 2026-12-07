import React from "react";
import type { Project } from "../../content/projects.ts";
import { navigateTo } from "../../content/site.ts";

export interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

const matPalettes: Record<string, string> = {
  "whispering-greens": "bg-[#E4ECE6]",
  iomovo: "bg-[#E6ECF8]",
  jiitak: "bg-[#EFE8DC]",
  cocaimo: "bg-[#EAE6F3]",
  arbuza: "bg-[#EAECE4]",
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  featured = false,
}) => {
  const { src, alt, width, height, sources } = project.image;
  const detailPath = `/projects/${project.slug}`;
  const matBg = matPalettes[project.slug] || "bg-[#F2EDE4]";

  const handleDetailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo(detailPath);
  };

  const stackSummary = project.tags.slice(0, 4).join(" · ");

  if (featured) {
    return (
      <article className="group bg-[#FFFFFF] border border-[#E2DACD] hover:border-[#CEC4B4] rounded-[16px] p-5 sm:p-8 lg:p-10 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-[#121622]/6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <a
          href={detailPath}
          onClick={handleDetailClick}
          className={`lg:col-span-7 block ${matBg} p-3 sm:p-5 rounded-[14px] overflow-hidden`}
          aria-label={`Read case study for ${project.name}`}
        >
          <div className="rounded-[10px] overflow-hidden aspect-video shadow-md shadow-[#121622]/10 bg-[#FAF8F4]">
            <picture>
              {sources?.avif && (
                <source srcSet={sources.avif} type="image/avif" />
              )}
              {sources?.webp && (
                <source srcSet={sources.webp} type="image/webp" />
              )}
              <img
                src={src}
                alt={alt}
                width={width}
                height={height}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </picture>
          </div>
        </a>

        <div className="lg:col-span-5 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center justify-between text-xs mb-4">
              <span className="uppercase tracking-[0.08em] text-[#2447E5] font-bold">
                Featured · {project.category}
              </span>
              <span className="text-[#575B66] font-medium">{project.year}</span>
            </div>

            <h3
              className="text-2xl sm:text-4xl font-bold tracking-tight text-[#16181D] group-hover:text-[#2447E5] transition-colors mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <a href={detailPath} onClick={handleDetailClick}>
                {project.name}
              </a>
            </h3>

            <p className="text-sm sm:text-base text-[#575B66] leading-relaxed mb-6">
              {project.description}
            </p>

            <p className="text-xs font-medium text-[#575B66] border-t border-[#E2DACD] pt-4 mb-6">
              {stackSummary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={detailPath}
              onClick={handleDetailClick}
              className="rounded-full bg-[#121622] text-[#FAF8F4] hover:bg-[#2447E5] px-5 py-2.5 text-xs font-bold tracking-wide inline-flex items-center gap-2 transition-colors duration-200"
            >
              <span>Read case study</span>
              <span aria-hidden="true">→</span>
            </a>

            <a
              href={project.link}
              target={project.isExternal ? "_blank" : undefined}
              rel={project.isExternal ? "noopener noreferrer" : undefined}
              className="text-xs font-semibold text-[#575B66] hover:text-[#16181D] inline-flex items-center gap-1 py-2 transition-colors"
            >
              <span>Live site</span>
              <span aria-hidden="true">↗</span>
              {project.isExternal && (
                <span className="sr-only"> (opens in a new tab)</span>
              )}
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col justify-between bg-[#FFFFFF] border border-[#E2DACD] hover:border-[#CEC4B4] rounded-[16px] p-5 sm:p-7 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-[#121622]/6">
      <div>
        <a
          href={detailPath}
          onClick={handleDetailClick}
          className={`block ${matBg} p-3 rounded-[12px] overflow-hidden mb-6`}
          aria-label={`Read case study for ${project.name}`}
        >
          <div className="rounded-[8px] overflow-hidden aspect-video shadow-sm shadow-[#121622]/10 bg-[#FAF8F4]">
            <picture>
              {sources?.avif && (
                <source srcSet={sources.avif} type="image/avif" />
              )}
              {sources?.webp && (
                <source srcSet={sources.webp} type="image/webp" />
              )}
              <img
                src={src}
                alt={alt}
                width={width}
                height={height}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </picture>
          </div>
        </a>

        <div className="flex items-center justify-between text-xs text-[#575B66] mb-2">
          <span className="uppercase tracking-[0.08em] font-semibold text-[#2447E5]">
            {project.category}
          </span>
          <span className="font-medium">{project.year}</span>
        </div>

        <h3
          className="text-2xl sm:text-3xl font-bold tracking-tight text-[#16181D] group-hover:text-[#2447E5] transition-colors mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <a href={detailPath} onClick={handleDetailClick}>
            {project.name}
          </a>
        </h3>

        <p className="text-sm sm:text-base text-[#575B66] mb-6 leading-relaxed">
          {project.description}
        </p>
      </div>

      <div>
        <p className="text-xs font-medium text-[#575B66] mb-5">{stackSummary}</p>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E2DACD]">
          <a
            href={detailPath}
            onClick={handleDetailClick}
            className="text-xs font-bold tracking-wide text-[#16181D] group-hover:text-[#2447E5] inline-flex items-center gap-2 py-2 min-h-[44px] transition-colors"
          >
            <span>Read case study</span>
            <span aria-hidden="true">→</span>
          </a>

          <a
            href={project.link}
            target={project.isExternal ? "_blank" : undefined}
            rel={project.isExternal ? "noopener noreferrer" : undefined}
            className="text-xs font-semibold text-[#575B66] hover:text-[#16181D] inline-flex items-center gap-1 py-2 min-h-[44px] transition-colors"
          >
            <span>Live site</span>
            <span aria-hidden="true">↗</span>
            {project.isExternal && (
              <span className="sr-only"> (opens in a new tab)</span>
            )}
          </a>
        </div>
      </div>
    </article>
  );
};
