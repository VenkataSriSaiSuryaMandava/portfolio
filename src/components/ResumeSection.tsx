"use client";
import SectionHeading from "@/components/SectionHeading";
import { FiDownload, FiExternalLink } from "react-icons/fi";
import styles from "./ui/ProjectDashboard.module.css";
export default function ResumeSection(){
 return <section id="resume" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
 <SectionHeading title="Resume" subtitle="Professional experience, engineering projects and technical expertise." />
 <div className="card-surface mx-auto mt-10 grid max-w-5xl items-center gap-8 p-6 sm:p-10 md:grid-cols-2">
 <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" aria-label="Preview resume PDF" className={styles.folder}>
 <svg viewBox="0 0 360 300" className="mx-auto w-full max-w-sm" aria-hidden="true">
 <path d="M32 85V52Q32 39 45 39H147L172 64H315Q328 64 328 77V262H32Z" fill="#c4b5fd"/>
 <g className={styles.paper}><rect x="92" y="28" width="184" height="216" rx="5" fill="white" stroke="#d8dce5"/><text x="184" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">RESUME</text><text x="184" y="65" textAnchor="middle" fontSize="7" fill="#475569">VENKATA SRI SAI SURYA MANDAVA</text>{[0,1,2,3].map(i=><g key={i}><rect x="108" y={81+i*35} width="62" height="5" rx="2" fill="#475569"/>{[0,1,2].map(j=><rect key={j} x="108" y={91+i*35+j*7} width={j===2?105:151} height="3" rx="1.5" fill="#cbd5e1"/>)}</g>)}</g>
 <path d="M22 126Q20 114 34 114H331Q344 114 342 127L324 267Q323 278 311 278H49Q37 278 35 267Z" fill="#6d5bb8"/><path d="M32 120H332" stroke="#a99bdd" strokeWidth="3"/><text x="180" y="190" textAnchor="middle" fontSize="24" fontWeight="700" fill="white">Resume</text><text x="180" y="214" textAnchor="middle" fontSize="11" fill="#f0eaff">PROFESSIONAL PROFILE</text>
 </svg></a>
 <div><p className="text-xs font-semibold uppercase tracking-widest text-primary">Professional document</p><h3 className="mt-3 text-3xl font-bold tracking-tight">My Resume</h3><p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-300">Explore my professional experience, technical skills, education and engineering projects in one document.</p><div className="mt-7 flex flex-col gap-3"><a href="/resume.pdf" download className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white"><FiDownload/>Download Resume</a><a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary/30 px-5 py-3 font-semibold text-primary">Preview Resume <FiExternalLink/></a></div></div>
 </div></section>;
}
