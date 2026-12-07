"use client";

import Image from "next/image";
import { useState } from "react";
import { FiArrowUpRight, FiChevronDown, FiGithub, FiExternalLink } from "react-icons/fi";
import SectionHeading from "@/components/SectionHeading";
import SectionReveal from "@/components/ui/SectionReveal";
import { projects } from "@/data/data";
import { projectVisuals } from "@/data/projectVisuals";

type Project = (typeof projects)[number];
const filters = ["All", "Agentic AI", "Backend", "Full-Stack", "ML & Research"] as const;
type Filter = (typeof filters)[number];
const meta: Record<string, { category: Exclude<Filter, "All">; metric?: string; label?: string }> = {
  "Aegis AI — Personal Agent": { category: "Agentic AI", metric: "1,372", label: "Backend regression tests · v0.4.0" },
  "Dispute Triage Lab": { category: "Backend", metric: "0.016ms", label: "Approx. P99 local engine latency" },
  "Computer-Use Automation System": { category: "Agentic AI", metric: "Deterministic replay", label: "No LLM inference during execution" },
  "RoomieConnect": { category: "Full-Stack", metric: "1,000+", label: "Transactions with consistent balances" },
  "Crime Analytics System": { category: "Backend" },
  "DeepMed": { category: "ML & Research" },
  "Blood Sugar Regulatory System": { category: "ML & Research" },
  "Smart Parking System": { category: "Backend" },
  "Cloud-Native AI Platform for Crop Stress Detection": { category: "ML & Research" },
  "Portfolio Website": { category: "Full-Stack" },
};
const flagshipTitle = "Aegis AI — Personal Agent";

function Laptop({ project, featured = false }: { project: Project; featured?: boolean }) {
  const visual = projectVisuals[project.title];
  return (
    <figure className="min-w-0 w-full">
      <div className="mx-auto w-[94%] rounded-t-xl rounded-b-md bg-slate-900 p-1.5 shadow-md ring-1 ring-black/15 sm:p-2">
        <div className="mx-auto mb-1 h-1 w-1 rounded-full bg-slate-500" aria-hidden="true" />
        <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-slate-950">
          {visual && <Image src={visual.src} alt={visual.alt} fill unoptimized sizes={featured ? "(min-width: 1024px) 540px, 90vw" : "(min-width: 1024px) 350px, (min-width: 640px) 45vw, 90vw"} className="object-contain" loading="lazy" />}
        </div>
      </div>
      <div aria-hidden="true" className="relative mx-auto h-2 w-full rounded-b-[50%] bg-gradient-to-b from-slate-200 via-slate-400 to-slate-500 shadow-sm">
        <span className="absolute left-[40%] top-0 h-1 w-[20%] rounded-b-md bg-slate-500/80" />
      </div>
      <figcaption className="mt-2 text-center text-[11px] leading-relaxed text-gray-600 dark:text-gray-400">{visual?.label ?? "Project visual unavailable"}</figcaption>
    </figure>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const common = "inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-primary/40";
  return (
    <div className="flex flex-wrap gap-2">
      {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className={`${common} bg-primary text-white hover:opacity-90`} aria-label={`${project.demoLabel ?? "Demo"}: ${project.title}`}>{project.demoLabel ?? "Demo"}<FiExternalLink aria-hidden="true" /></a>}
      {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className={`${common} border border-primary/30 text-primary hover:bg-primary/10`} aria-label={`${project.githubLabel ?? "GitHub"}: ${project.title}`}><FiGithub aria-hidden="true" />{project.githubLabel ?? "GitHub"}</a>}
      {project.publicationId && <a href={`/?highlight=${encodeURIComponent(project.publicationId)}#publications`} className={`${common} border border-primary/30 text-primary hover:bg-primary/10`}>Publication <FiArrowUpRight aria-hidden="true" /></a>}
    </div>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <details className="group mt-4 border-t border-gray-200/70 pt-3 dark:border-gray-800/70">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-lg py-2 text-sm font-semibold text-primary focus-visible:ring-2 focus-visible:ring-primary/40 [&::-webkit-details-marker]:hidden">
        Explore project <FiChevronDown aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
      </summary>
      <div className="space-y-4 pb-2 pt-3 text-sm leading-relaxed text-gray-700 dark:text-gray-200">
        <p>{project.description}</p>
        {project.highlights?.length ? <div><h4 className="mb-2 font-semibold text-gray-900 dark:text-gray-100">Engineering highlights</h4><ul className="list-disc space-y-2 pl-5">{project.highlights.map((h, i) => <li key={i}>{h}</li>)}</ul></div> : null}
        <div><h4 className="mb-2 font-semibold text-gray-900 dark:text-gray-100">Technologies</h4><div className="flex flex-wrap gap-2">{project.tech.map(t => <span key={t} className="rounded-full border border-gray-200/70 bg-white/60 px-2.5 py-1 text-xs dark:border-gray-800/70 dark:bg-black/20">{t}</span>)}</div></div>
      </div>
    </details>
  );
}

function ProjectCard({ project, featured = false, accent = 0 }: { project: Project; featured?: boolean; accent?: number }) {
  const info = meta[project.title];
  return (
    <article data-accent={String(accent % 6)} className={`card-surface min-w-0 p-4 sm:p-5 ${featured ? "lg:p-8" : ""}`}>
      <div className={featured ? "grid items-center gap-6 lg:grid-cols-[1fr_1.1fr]" : "flex flex-col gap-4"}>
        <div className={featured ? "min-w-0 lg:order-2" : "min-w-0"}><Laptop project={project} featured={featured} /></div>
        <div className={featured ? "min-w-0 lg:order-1" : "min-w-0"}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-primary">{featured ? "Flagship project · " : ""}{info?.category ?? "Project"}</p>
          <h3 className={`${featured ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"} font-bold tracking-tight break-words text-gray-900 dark:text-gray-100`}>{project.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">{project.tagline}</p>
          {info?.metric && <div className="mt-4 rounded-xl border border-primary/15 bg-primary/5 p-3"><p className={`${featured ? "text-2xl" : "text-lg"} font-bold text-primary`}>{info.metric}</p><p className="mt-1 text-xs text-gray-600 dark:text-gray-300">{info.label}</p></div>}
          <div className="mt-4 flex flex-wrap gap-1.5">{project.tech.slice(0, 4).map(t => <span key={t} className="rounded-full bg-gray-100/80 px-2.5 py-1 text-xs text-gray-700 dark:bg-gray-900/80 dark:text-gray-200">{t}</span>)}{project.tech.length > 4 && <span className="px-2 py-1 text-xs text-gray-500 dark:text-gray-400">+{project.tech.length - 4} in details</span>}</div>
          <div className="mt-4"><ProjectLinks project={project} /></div>
        </div>
      </div>
      <ProjectDetails project={project} />
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [showMore, setShowMore] = useState(false);
  const matching = projects.filter(p => filter === "All" || meta[p.title]?.category === filter);
  const visible = filter === "All" && !showMore ? matching.slice(0, 4) : matching;
  const flagship = visible.find(p => p.title === flagshipTitle);
  const remaining = visible.filter(p => p.title !== flagshipTitle);
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8">
      <SectionReveal><SectionHeading title="Projects" subtitle="Selected projects across software engineering, AI and distributed systems" /></SectionReveal>
      <div className="mx-auto mt-8 max-w-7xl">
        <div role="group" aria-label="Filter projects by engineering discipline" className="mb-7 flex flex-wrap justify-center gap-2">
          {filters.map(f => <button type="button" key={f} aria-pressed={filter === f} onClick={() => { setFilter(f); setShowMore(false); }} className={`rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-primary/40 ${filter === f ? "border-primary bg-primary text-white" : "border-primary/25 bg-white/60 text-gray-700 hover:bg-primary/10 dark:bg-black/20 dark:text-gray-200"}`}>{f}</button>)}
        </div>
        <p aria-live="polite" className="mb-4 text-center text-xs text-gray-600 dark:text-gray-400">Showing {visible.length} of {matching.length} projects{filter !== "All" ? ` · ${filter}` : ""}</p>
        {flagship && <div className="mb-6"><ProjectCard key={flagship.title} project={flagship} featured /></div>}
        <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">{remaining.map((p, i) => <ProjectCard key={p.title} project={p} accent={i + 1} />)}</div>
        {filter === "All" && matching.length > 4 && <div className="mt-8 flex justify-center"><button type="button" aria-expanded={showMore} onClick={() => setShowMore(v => !v)} className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-5 py-3 text-sm font-semibold text-primary transition hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-primary/40">{showMore ? "Show fewer projects" : `Explore ${matching.length - 4} more projects`}<FiChevronDown aria-hidden="true" className={`transition-transform motion-reduce:transition-none ${showMore ? "rotate-180" : ""}`} /></button></div>}
      </div>
    </section>
  );
}
