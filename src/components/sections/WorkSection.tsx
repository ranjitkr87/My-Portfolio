import React from "react";
import { projects, getProjectBySlug } from "../../content/projects.ts";
import { navigateTo } from "../../content/site.ts";
import { SectionHeader } from "../ui/SectionHeader.tsx";
import { ProjectCard } from "../cards/ProjectCard.tsx";
import { Icon } from "../ui/Icon.tsx";

export const WorkSection: React.FC = () => {
  const featured = projects[0];
  const gridProjects = projects.slice(1);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-20 sm:py-24 border-t border-[#E2DACD]"
      data-mode="void"
    >
      <SectionHeader
        id="work-heading"
        badge="Selected Works"
        title="Projects & Case Studies"
        meta="2022 — 2026"
      />

      <div className="space-y-8">
        {featured && <ProjectCard project={featured} featured />}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {gridProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export interface ProjectDetailViewProps {
  slug: string;
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  slug,
}) => {
  const project = getProjectBySlug(slug);

  const handleInternalClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    to: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo(to);
  };

  if (!project) {
    return (
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-24 sm:py-32 text-center">
        <span className="text-xs text-[#2447E5] uppercase tracking-[0.12em] font-bold block mb-4">
          404 · Not Found
        </span>
        <h1
          className="text-4xl sm:text-5xl font-bold tracking-tight text-[#16181D] mb-5"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Case study not found
        </h1>
        <p className="text-base text-[#575B66] max-w-md mx-auto mb-10">
          The project page you requested doesn&apos;t exist or may have moved.
        </p>
        <a
          href="/#work"
          onClick={(e) => handleInternalClick(e, "/#work")}
          className="inline-flex items-center gap-2 rounded-full bg-[#2447E5] text-[#FAF8F4] px-7 py-3 text-xs font-bold hover:bg-[#1B38BD] transition-colors"
        >
          <span aria-hidden="true">←</span>
          <span>Back to all projects</span>
        </a>
      </section>
    );
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="w-full" data-mode="void">
      {/* Top Hero & Metadata */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-10 sm:pt-14 pb-16 sm:pb-24">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-[#E2DACD]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-[#575B66]">
            <a
              href="/"
              onClick={(e) => handleInternalClick(e, "/")}
              className="hover:text-[#2447E5] transition-colors py-2 min-h-[44px] inline-flex items-center"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/#work"
              onClick={(e) => handleInternalClick(e, "/#work")}
              className="hover:text-[#2447E5] transition-colors py-2 min-h-[44px] inline-flex items-center"
            >
              Projects
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#16181D]" aria-current="page">
              {project.name}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs text-[#575B66] font-medium">
              Case Study {project.number} · {project.year}
            </span>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#2447E5] text-[#FAF8F4] px-5 py-2 text-xs font-bold hover:bg-[#1B38BD] transition-colors"
            >
              <span>Visit live site</span>
              <Icon name="arrow-diagonal" size={14} />
            </a>
          </div>
        </div>

        {/* Title & Tagline */}
        <div className="max-w-4xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs text-[#2447E5] uppercase tracking-[0.12em] font-bold mb-4">
            <span>{project.category}</span>
          </div>

          <h1
            className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.04] text-[#16181D] mb-5"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {project.name}
          </h1>

          <p className="text-lg sm:text-2xl text-[#575B66] leading-relaxed max-w-3xl mb-6">
            {project.tagline}
          </p>

          <p className="text-xs font-medium text-[#575B66]">
            {project.tags.join(" · ")}
          </p>
        </div>

        {/* 4-Column Project Metadata Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 sm:p-8 bg-[#F2EDE4] border border-[#E2DACD] rounded-[14px] mb-12 sm:mb-16">
          <div>
            <span className="text-xs text-[#575B66] block mb-1.5">Client</span>
            <p className="text-sm sm:text-base font-bold text-[#16181D]">
              {project.client}
            </p>
          </div>
          <div>
            <span className="text-xs text-[#575B66] block mb-1.5">Role</span>
            <p className="text-sm sm:text-base font-bold text-[#16181D]">
              {project.role}
            </p>
          </div>
          <div>
            <span className="text-xs text-[#575B66] block mb-1.5">Timeline</span>
            <p className="text-sm sm:text-base font-bold text-[#16181D]">
              {project.timeline}
            </p>
          </div>
          <div>
            <span className="text-xs text-[#575B66] block mb-1.5">Live URL</span>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm sm:text-base font-bold text-[#2447E5] hover:text-[#16181D] underline underline-offset-4 transition-colors break-all"
            >
              {project.title} ↗
            </a>
          </div>
        </div>

        {/* Gallery-Matted Showcase Frame */}
        <div className="bg-[#E6ECF8] p-4 sm:p-8 rounded-[18px] mb-16 sm:mb-20">
          <div className="bg-[#FFFFFF] rounded-[12px] overflow-hidden aspect-video shadow-xl shadow-[#121622]/10">
            <picture>
              {project.image.sources?.avif && (
                <source srcSet={project.image.sources.avif} type="image/avif" />
              )}
              {project.image.sources?.webp && (
                <source srcSet={project.image.sources.webp} type="image/webp" />
              )}
              <img
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                className="w-full h-full object-cover"
              />
            </picture>
          </div>
        </div>

        {/* Key Outcomes / Engineering Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-16 border-b border-[#E2DACD]">
          {project.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`border-t-2 pt-5 ${
                idx === 0 ? "border-[#2447E5]" : "border-[#E2DACD]"
              }`}
            >
              <span
                className="text-3xl sm:text-4xl font-bold text-[#16181D] block leading-none mb-2 tracking-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {metric.value}
              </span>
              <span className="text-xs text-[#575B66] font-medium uppercase tracking-[0.06em]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        {/* Project Overview & Deliverables */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs text-[#2447E5] uppercase tracking-[0.12em] font-bold block">
              Overview
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#16181D]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Scope &amp; execution
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-[#575B66] leading-relaxed">
              {project.overview.map((paragraph, index) => (
                <p key={index} className={index === 0 ? "text-[#16181D]" : ""}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#FFFFFF] border border-[#E2DACD] rounded-[14px] p-6 sm:p-8 shadow-sm">
              <span className="text-xs text-[#2447E5] uppercase tracking-[0.12em] font-bold block mb-5">
                Deliverables
              </span>
              <ul className="space-y-4">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#16181D]"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#177253]/12 border border-[#177253]/40 text-[#177253] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon name="check" size={11} />
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Used Band (Midnight Navy) */}
      <section
        className="w-full bg-[#121622] py-20 sm:py-24"
        data-mode="surface"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="border-b border-[#27304A] pb-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs text-[#8CA5FF] uppercase tracking-[0.12em] font-bold block mb-2">
                Stack &amp; Tooling
              </span>
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight text-[#FAF8F4]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Technologies used
              </h2>
            </div>
            <span className="text-xs text-[#A8B2C8]">
              {project.technologies.length} core tools
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.technologies.map((tech, idx) => (
              <div
                key={tech.name}
                className="bg-[#1A2033] border border-[#27304A] rounded-[12px] p-6 sm:p-8"
              >
                <span className="text-xs text-[#8CA5FF] font-semibold block mb-2">
                  0{idx + 1} · {tech.category}
                </span>
                <h3
                  className="text-xl sm:text-2xl font-bold tracking-tight text-[#FAF8F4] mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {tech.name}
                </h3>
                <p className="text-sm sm:text-base text-[#A8B2C8] leading-relaxed">
                  {tech.usage}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problems Faced & Solutions Band (Warm Oatmeal) */}
      <section
        className="w-full bg-[#F2EDE4] text-[#16181D] py-20 sm:py-24 border-b border-[#E2DACD]"
        data-mode="paper"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="border-b border-[#E2DACD] pb-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.12em] text-[#2447E5] font-bold block mb-2">
                Engineering Notes
              </span>
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight text-[#16181D]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Problems faced &amp; solved
              </h2>
            </div>
            <p className="text-sm text-[#575B66] max-w-md leading-relaxed">
              Practical constraints encountered during the build and how each
              one was resolved.
            </p>
          </div>

          <div className="space-y-6">
            {project.challenges.map((challenge, idx) => (
              <div
                key={challenge.title}
                className="bg-[#FFFFFF] border border-[#E2DACD] rounded-[14px] p-6 sm:p-8 md:p-10 shadow-sm"
              >
                <div className="flex items-center gap-3 pb-5 mb-6 border-b border-[#E2DACD]">
                  <span className="w-8 h-8 rounded-full bg-[#2447E5] text-[#FAF8F4] text-xs font-bold flex items-center justify-center flex-shrink-0">
                    0{idx + 1}
                  </span>
                  <h3
                    className="text-xl sm:text-2xl font-bold tracking-tight text-[#16181D]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {challenge.title}
                  </h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-5">
                  <div className="bg-[#FAF8F4] border border-[#E2DACD] rounded-[10px] p-5">
                    <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#575B66] block mb-2">
                      The challenge
                    </span>
                    <p className="text-sm sm:text-base text-[#16181D] leading-relaxed">
                      {challenge.problem}
                    </p>
                  </div>

                  <div className="bg-[#121622] text-[#FAF8F4] rounded-[10px] p-5">
                    <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#8CA5FF] block mb-2">
                      How it was solved
                    </span>
                    <p className="text-sm sm:text-base text-[#FAF8F4]/90 leading-relaxed">
                      {challenge.solution}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#575B66]">
                  <strong className="text-[#177253]">Outcome:</strong>{" "}
                  {challenge.outcome}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next / Previous Project & CTA Band */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-20 sm:py-24">
        <span className="text-xs text-[#2447E5] uppercase tracking-[0.12em] font-bold block mb-6">
          More Projects
        </span>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          <a
            href={`/projects/${prevProject.slug}`}
            onClick={(e) =>
              handleInternalClick(e, `/projects/${prevProject.slug}`)
            }
            className="group bg-[#FFFFFF] border border-[#E2DACD] hover:border-[#2447E5]/50 rounded-[14px] p-6 sm:p-8 transition-all flex flex-col justify-between shadow-sm hover:shadow-md"
          >
            <span className="text-xs text-[#575B66] group-hover:text-[#2447E5] mb-3 inline-flex items-center gap-2 transition-colors font-semibold">
              <span aria-hidden="true">←</span>
              <span>Previous project</span>
            </span>
            <div>
              <h3
                className="text-2xl font-bold tracking-tight text-[#16181D] group-hover:text-[#2447E5] transition-colors"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {prevProject.name}
              </h3>
              <p className="text-xs text-[#575B66] mt-1">
                {prevProject.category}
              </p>
            </div>
          </a>

          <a
            href={`/projects/${nextProject.slug}`}
            onClick={(e) =>
              handleInternalClick(e, `/projects/${nextProject.slug}`)
            }
            className="group bg-[#FFFFFF] border border-[#E2DACD] hover:border-[#2447E5]/50 rounded-[14px] p-6 sm:p-8 transition-all flex flex-col justify-between md:text-right shadow-sm hover:shadow-md"
          >
            <span className="text-xs text-[#575B66] group-hover:text-[#2447E5] mb-3 inline-flex items-center md:justify-end gap-2 transition-colors font-semibold">
              <span>Next project</span>
              <span aria-hidden="true">→</span>
            </span>
            <div>
              <h3
                className="text-2xl font-bold tracking-tight text-[#16181D] group-hover:text-[#2447E5] transition-colors"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {nextProject.name}
              </h3>
              <p className="text-xs text-[#575B66] mt-1">
                {nextProject.category}
              </p>
            </div>
          </a>
        </div>

        {/* Midnight Navy CTA Block */}
        <div className="bg-[#121622] rounded-[20px] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-xl shadow-[#121622]/10">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-[0.12em] text-[#8CA5FF] font-bold block mb-3">
              Work together
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold tracking-tight text-[#FAF8F4] mb-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Need something similar?
            </h2>
            <p className="text-sm sm:text-base text-[#A8B2C8] leading-relaxed">
              Let&apos;s talk through your Webflow, Sanity CMS, or React build.
            </p>
          </div>

          <a
            href="/#cta"
            onClick={(e) => handleInternalClick(e, "/#cta")}
            className="shrink-0 rounded-full bg-[#2447E5] text-[#FAF8F4] hover:bg-[#FAF8F4] hover:text-[#121622] px-7 py-3.5 text-xs font-bold transition-colors"
          >
            Start a conversation →
          </a>
        </div>
      </section>
    </article>
  );
};
