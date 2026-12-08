"use client";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/data";
import type { Project } from "@/types";
import { FiX, FiArrowUpRight, FiGithub, FiExternalLink, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import ProjectDashboard from "./ui/ProjectDashboard";

const filters = ["All Projects", "Agentic AI", "Backend", "Full-Stack", "ML & Research"] as const;
type Category = typeof filters[number];
function category(p: Project): Category {
  const t = p.title.toLowerCase();
  if (/aegis|computer.use/.test(t)) return "Agentic AI";
  if (/deepmed|blood sugar|crop stress/.test(t)) return "ML & Research";
  if (/roomie|portfolio/.test(t)) return "Full-Stack";
  return "Backend";
}
function summary(p: Project): string {
 const summaries: [RegExp,string][] = [
 [/aegis/i,"A privacy-first personal AI agent that connects chat, email, calendars, tasks, files and career workflows in one workspace."],
 [/dispute/i,"A deterministic payment dispute system that analyzes transaction evidence and produces explainable, auditable decisions."],
 [/computer.use/i,"An intelligent automation system that discovers browser workflows and replays them deterministically."],
 [/roomie/i,"A full-stack expense management platform that simplifies shared bills, group balances and secure settlements."],
 [/crime/i,"A data analytics platform that identifies crime patterns, geographic hotspots and regional trends."],
 [/deepmed/i,"A deep learning research platform that trains, benchmarks and evaluates healthcare prediction models."],
 [/blood sugar/i,"A machine learning research system that processes glucose signals and evaluates insulin prediction models."],
 [/parking/i,"An IoT-enabled parking system that tracks occupancy and exposes real-time parking availability."],
 [/crop stress/i,"A cloud-native computer vision pipeline that identifies crop stress using multispectral imagery."],
 [/portfolio/i,"A responsive engineering portfolio that presents professional experience, technical projects and skills through accessible interfaces."]
 ];
 return summaries.find(([pattern])=>pattern.test(p.title))?.[1] ?? p.description;
}
const ordered = [...projects];

export default function Projects() {
  const [filter,setFilter] = useState<Category>("All Projects");
  const [page,setPage] = useState(0);
  const [tab,setTab] = useState<"Overview" | "Achievements" | "Tech Stack" | "Links">("Overview");
  const [selected,setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const filtered = ordered.filter(p=>filter==="All Projects" || category(p)===filter);
  const pageSize=6;
  const pages=Math.max(1,Math.ceil(filtered.length/pageSize));
  const visible=filtered.slice(page*pageSize,(page+1)*pageSize);
  useEffect(()=>{
    if(selected && dialog.current && !dialog.current.open) dialog.current.showModal();
  },[selected]);
  function close() { dialog.current?.close(); }
  function select(f: Category) {setFilter(f);setPage(0);}
  return <section id="projects" className="mx-auto max-w-7xl px-4 py-24 sm:px-8">
    <SectionHeading title="Projects" subtitle="Ideas turned into working systems, with a focus on real problems, engineering decisions and measurable outcomes." />
    <div className="mt-8 flex flex-wrap justify-center gap-2" aria-label="Project categories">
      {filters.map(f=><button key={f} type="button" aria-pressed={filter===f} onClick={()=>select(f)} className={`rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:ring-2 focus-visible:ring-primary ${filter===f?"border-primary bg-primary text-white":"border-gray-200 bg-white/70 text-gray-700 hover:border-primary dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"}`}>{f}</button>)}
    </div>
    <div className="mt-8 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {visible.map(p=><article key={p.title} className="card-surface min-w-0 overflow-hidden">
        <button type="button" aria-haspopup="dialog" onClick={e=>{trigger.current=e.currentTarget;setTab("Overview");setSelected(p);}} className="group flex h-full w-full flex-col text-left focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary">
          <div className="w-full p-3"><ProjectDashboard title={p.title} /></div>
          <div className="flex w-full flex-1 flex-col px-4 pb-4 pt-1">
            <h3 className="min-h-[3rem] text-base font-bold leading-snug">{p.title}</h3>
            <p className="mt-1 leading-relaxed text-sm text-gray-600 dark:text-gray-300" title={p.tagline}>{summary(p)}</p>
            <div className="mt-auto pt-4 flex items-center justify-between text-sm font-semibold text-primary">Explore project <FiArrowUpRight aria-hidden="true"/></div>
          </div>
        </button>
      </article>)}
    </div>
    <div className="mt-8 flex flex-wrap items-center justify-center gap-2" aria-label="Project pages">
      <button type="button" disabled={page===0} onClick={()=>setPage(page-1)} className="inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-sm disabled:opacity-40"><FiChevronLeft/>Back</button>
      {Array.from({length:pages},(_,i)=><button key={i} type="button" aria-current={page===i?"page":undefined} onClick={()=>setPage(i)} className={`h-10 w-10 rounded-xl border text-sm ${page===i?"bg-primary text-white":""}`}>{i+1}</button>)}
      <button type="button" disabled={page>=pages-1} onClick={()=>setPage(page+1)} className="inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-sm disabled:opacity-40">Next<FiChevronRight/></button>
      <span className="basis-full text-center text-xs text-gray-500 dark:text-gray-400" aria-live="polite">Page {page+1} of {pages} · {filtered.length} projects</span>
    </div>
    <dialog ref={dialog} aria-labelledby="project-modal-title" onClose={()=>{setSelected(null);trigger.current?.focus();}} onClick={e=>{if(e.target===e.currentTarget) close();}} className="m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-4xl overflow-y-auto rounded-2xl border border-gray-200 bg-white p-0 text-gray-900 shadow-2xl backdrop:bg-black/60 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100">
      {selected && <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold text-primary">{category(selected)}</p><h3 id="project-modal-title" className="mt-1 text-2xl font-bold">{selected.title}</h3></div><button type="button" autoFocus aria-label="Close project details" onClick={close} className="rounded-xl border p-2"><FiX size={22}/></button></div>
        <div className="mt-5"><ProjectDashboard title={selected.title}/></div>
        <div className="sticky top-0 z-10 mt-5 flex flex-wrap gap-2 border-b border-gray-200 bg-white/95 py-3 dark:border-gray-800 dark:bg-gray-950/95" aria-label="Project detail views">
          {(["Overview","Achievements","Tech Stack","Links"] as const).map(t=><button key={t} type="button" aria-pressed={tab===t} onClick={()=>setTab(t)} className={`rounded-xl px-3 py-2 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-primary ${tab===t?"bg-primary text-white":"bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200"}`}>{t}</button>)}
        </div>
        <div className="min-h-[160px] py-5" aria-label={tab}>
        {tab==="Overview" && <><h4 className="text-lg font-semibold">Project overview</h4><p className="mt-3 leading-relaxed">{selected.description}</p><p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{selected.tagline}</p></>}
        {tab==="Achievements" && <><h4 className="text-lg font-semibold">Engineering achievements</h4>{selected.highlights?.length?<ul className="mt-4 space-y-3">{selected.highlights.map((h,i)=><li key={i} className="flex gap-3 rounded-xl border border-gray-200 p-3 text-sm leading-relaxed dark:border-gray-800"><span className="text-primary" aria-hidden="true">✓</span><span>{h}</span></li>)}</ul>:<p className="mt-3">See the project overview for details.</p>}</>}
        {tab==="Tech Stack" && <><h4 className="text-lg font-semibold">Technologies</h4><div className="mt-4 flex flex-wrap gap-2">{selected.tech.map((t,i)=><span key={i} className="rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm text-primary">{t}</span>)}</div></>}
        {tab==="Links" && !selected.github && !selected.demo && !selected.publicationId && <p>No external project links are currently available.</p>}
        </div>
        {tab === "Links" && (
<div className="flex flex-wrap gap-3">
          {selected.github && <a href={selected.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-primary/30 px-4 py-2 text-sm font-semibold text-primary"><FiGithub/>{selected.githubLabel || "GitHub"}</a>}
          {selected.demo && <a href={selected.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white">{selected.demoLabel || "Live Demo"}<FiExternalLink/></a>}
          {selected.publicationId && <a href={`#${selected.publicationId}`} className="rounded-xl border border-primary/30 px-4 py-2 text-sm font-semibold text-primary" onClick={e=>{e.preventDefault();const id=selected.publicationId!;close();window.location.hash=document.getElementById(id)?id:"publications";}}>Publication</a>}
        </div>
)}
      </div>}
    </dialog>
  </section>;
}
