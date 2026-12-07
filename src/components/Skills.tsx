"use client";

import SectionHeading from "@/components/SectionHeading";
import { skillCategories } from "@/data/data";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import SectionReveal from "@/components/ui/SectionReveal";

// Icons
import {
  SiC,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiAmazonaws,
  SiGooglecloud,
  SiMicrosoftazure,
  SiDocker,
  SiLinux,
  SiPython,
  SiTensorflow,
  SiPytorch,
  SiMysql,
  SiRedis,
  SiGithub,
  SiKubernetes,
  SiVisualstudiocode,
  SiJest,
  SiTestinglibrary,
  SiCypress,
  SiHtml5,
  SiCss3,
  SiFastapi,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { FiServer, FiShield, FiZap, FiLayers, FiCpu, FiCheckCircle } from "react-icons/fi";

/**
 * Resolve icon for a skill name
 */
function iconForSkill(name: string) {
  const key = name.toLowerCase();

  if (key.includes("react")) return <SiReact />;
  if (key.includes("next")) return <SiNextdotjs />;
  if (key.includes("typescript")) return <SiTypescript />;
  if (key.includes("javascript")) return <SiJavascript />;
  if (key.includes("tailwind")) return <SiTailwindcss />;
  if (key.includes("framer")) return <SiFramer />;
  if (key.includes("node")) return <SiNodedotjs />;
  if (key.includes("express")) return <SiExpress />;
  if (key.includes("postgres")) return <SiPostgresql />;
  if (key.includes("mongo")) return <SiMongodb />;
  if (key === "aws") return <SiAmazonaws />;
  if (key === "gcp") return <SiGooglecloud />;
  if (key === "azure") return <SiMicrosoftazure />;
  if (key.includes("docker")) return <SiDocker />;
  if (key.includes("linux")) return <SiLinux />;
  if (key.includes("python")) return <SiPython />;
  if (key === "java") return <FaJava />;
  if (key === "sql") return <FiLayers />;
  if (key.includes("c/c") || key === "c" || key.includes("c++")) return <SiC />;
  if (key.includes("tensorflow")) return <SiTensorflow />;
  if (key.includes("pytorch")) return <SiPytorch />;
  if (key.includes("fastapi")) return <SiFastapi />;
  if (key.includes("html")) return <SiHtml5 />;
  if (key.includes("css")) return <SiCss3 />;
  if (key.includes("mysql")) return <SiMysql />;
  if (key.includes("redis")) return <SiRedis />;
  if (key.includes("git")) return <SiGithub />;
  if (key.includes("github")) return <SiGithub />;
  if (key.includes("kubernetes")) return <SiKubernetes />;
  if (key.includes("vs code") || key.includes("visual studio code")) return <SiVisualstudiocode />;
  if (key.includes("jest")) return <SiJest />;
  if (key.includes("testing library")) return <SiTestinglibrary />;
  if (key.includes("cypress")) return <SiCypress />;
  if (key.includes("unit testing")) return <FiCheckCircle />;
  if (key.includes("microservices")) return <FiServer />;
  if (key.includes("nlp")) return <FiCpu />;
  if (key.includes("rest")) return <FiServer />;
  if (key.includes("auth")) return <FiShield />;
  if (key.includes("cicd")) return <FiZap />;
  if (key.includes("system")) return <FiLayers />;
  if (key.includes("machine") || key.includes("ml")) return <FiCpu />;

  return null;
}

export default function Skills() {
  // Keep reduced-motion hook to avoid animation-heavy UI for users who prefer it.
  const reduce = useReducedMotion();
  const [position, setPosition] = useState(0);
  const [direction, setDirection] = useState(1);

  const maxPosition = Math.max(0, skillCategories.length - 2);
  const visibleCategories = skillCategories.slice(position, position + 2);

  function move(next: number) {
    const target = Math.max(0, Math.min(next, maxPosition));

    if (target === position) return;

    setDirection(target > position ? 1 : -1);
    setPosition(target);
  }

  const arrowClass =
    "inline-flex h-11 w-11 items-center justify-center rounded-full " +
    "border border-primary/30 bg-white/60 dark:bg-black/30 " +
    "text-primary hover:bg-primary/10 transition " +
    "disabled:opacity-30 disabled:cursor-not-allowed " +
    "focus-visible:ring-2 focus-visible:ring-primary/40";

  const slideVariants = {
    enter: (dir: number) => ({
      opacity: reduce ? 1 : 0,
      x: reduce ? 0 : dir * 90,
      scale: reduce ? 1 : 0.98
    }),
    visible: { opacity: 1, x: 0, scale: 1 },
    exit: (dir: number) => ({
      opacity: reduce ? 1 : 0,
      x: reduce ? 0 : dir * -90,
      scale: reduce ? 1 : 0.98
    })
  };

  const categorySubtitle: Record<string, string> = {
    "Programming Languages": "Languages for systems, backend and full-stack development.",
    "Frameworks & Libraries": "Frameworks for building modern applications and services.",
    "Backend & Distributed Systems": "Scalable services, event-driven architectures and reliable processing.",
    "Agentic AI & Machine Learning": "Intelligent agents, model integration and retrieval systems.",
    "AI Evaluation & Security": "Agent reliability, evaluation frameworks and responsible execution.",
    "Databases & Data Infrastructure": "Relational, distributed and vector-based data storage.",
    "Cloud & DevOps": "Cloud infrastructure, containers and automated deployments.",
    "Observability & Testing": "Monitoring, automated validation and production reliability.",
    "Security & Developer Tools": "Secure engineering workflows and AI-assisted development."
};

  return (
    <section
      id="skills"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <SectionReveal>
        <SectionHeading
          title="Technical Skills"
          subtitle="Technologies, frameworks and engineering capabilities"
        />
      </SectionReveal>

      <div
        className="mt-8"
        role="region"
        aria-label="Technical skills carousel"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(position - 1);
          }

          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(position + 1);
          }
        }}
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <button
            type="button"
            className={arrowClass}
            onClick={() => move(position - 1)}
            disabled={position === 0}
            aria-label="Previous skill category"
          >
            <FiChevronLeft className="text-xl" />
          </button>

          <div className="text-center" aria-live="polite">
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              Categories {position + 1}–{Math.min(position + 2, skillCategories.length)} of {skillCategories.length}
            </p>

            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Explore all technical capabilities
            </p>
          </div>

          <button
            type="button"
            className={arrowClass}
            onClick={() => move(position + 1)}
            disabled={position === maxPosition}
            aria-label="Next skill category"
          >
            <FiChevronRight className="text-xl" />
          </button>
        </div>

        <div className="overflow-hidden p-2 -m-2">
          <motion.div layout={!reduce} className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              {visibleCategories.map((category, offset) => (
                <motion.div
                  key={category.category}
                  layout={!reduce}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: reduce ? 0 : 0.35, ease: "easeInOut" }}
                  className="h-full min-w-0"
                >
              <div data-accent={((position + offset) % 6).toString()} className="card-surface p-5 sm:p-6 h-full">
                {/* Category Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-primary">
                      {category.category}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                      {categorySubtitle[category.category] ?? ""}
                    </p>
                  </div>
                </div>

                {/* Skills Grid (clean cards, no progress bars) */}
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {category.skills.map((skill) => {
                    const Icon = iconForSkill(skill.name);

                    return (
                      <div
                        key={skill.name}
                        className="group relative rounded-2xl border border-gray-200/60 dark:border-gray-800/60 bg-white/70 dark:bg-black/40 p-3 hover:border-primary/30 hover:bg-primary/5 transition"
                      >
                        <div className="flex items-center gap-3">
                          {Icon ? (
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl border border-black/5 dark:border-white/10 bg-white/80 dark:bg-white/5 text-gray-800 dark:text-gray-100 group-hover:text-primary transition-colors">
                              {Icon}
                            </span>
                          ) : (
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl border border-black/5 dark:border-white/10 bg-white/80 dark:bg-white/5 text-gray-400">
                              •
                            </span>
                          )}
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-gray-900 dark:text-gray-100 break-words leading-snug">
                              {skill.name}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {Array.from({ length: maxPosition + 1 }, (_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => move(index)}
              aria-label={`Show skill categories starting at ${index + 1}`}
              aria-current={position === index ? "true" : undefined}
              className="flex h-8 min-w-8 items-center justify-center rounded-full"
            >
              <span
                className={`h-2 rounded-full transition-all ${
                  position === index
                    ? "w-6 bg-primary"
                    : "w-2 bg-gray-300 dark:bg-gray-600"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
