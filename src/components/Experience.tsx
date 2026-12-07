"use client";

import Image from "next/image";
import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion
} from "framer-motion";
import {
  FiCalendar,
  FiMapPin,
  FiChevronDown
} from "react-icons/fi";
import SectionHeading from "@/components/SectionHeading";
import SectionReveal from "@/components/ui/SectionReveal";
import { experiences } from "@/data/data";
import { experienceLogos } from "@/data/experienceLogos";

type CompanyInfo = {
  key: string;
  initials: string;
  color: string;
  years: string;
  metrics: {
    value: string;
    label: string;
  }[];
};

const companies: Record<string, CompanyInfo> = {
  "Visa Inc.": {
    key: "visa",
    initials: "VISA",
    color: "#1434CB",
    years: "2026 – Present",
    metrics: [
      {
        value: "40%",
        label: "Less manual escalation time"
      },
      {
        value: "<120ms",
        label: "P99 latency"
      },
      {
        value: "25%",
        label: "Fewer production regressions"
      }
    ]
  },

  "Honeywell": {
    key: "honeywell",
    initials: "H",
    color: "#D71920",
    years: "2025",
    metrics: [
      {
        value: "10M+",
        label: "Daily telemetry events"
      },
      {
        value: "35%",
        label: "Faster root-cause triage"
      },
      {
        value: "99.9%",
        label: "Availability"
      }
    ]
  },

  "JPMorgan Chase & Co.": {
    key: "jpmorgan-chase",
    initials: "JPMC",
    color: "#3974A7",
    years: "2023 – 2024",
    metrics: [
      {
        value: "1.5M+",
        label: "Daily financial transactions"
      },
      {
        value: "10K+",
        label: "Messages per second"
      },
      {
        value: "99.99%",
        label: "Availability"
      }
    ]
  },

  "Codegnan IT Solutions Pvt Ltd": {
    key: "codegnan",
    initials: "CG",
    color: "#6366F1",
    years: "2023",
    metrics: [
      {
        value: "10K+",
        label: "Active platform users"
      },
      {
        value: "50+",
        label: "Secured REST endpoints"
      }
    ]
  }
};

export default function Experience() {
  const reduce = useReducedMotion();

  const [openCompany, setOpenCompany] =
    useState<string | null>(null);

  function toggleCompany(company: string) {
    setOpenCompany(current =>
      current === company ? null : company
    );
  }

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-8"
    >
      <SectionReveal>
        <SectionHeading
          title="Experience"
          subtitle="Professional experience and engineering achievements"
        />
      </SectionReveal>

      <div className="relative mt-12">

        {/* Continuous vertical timeline */}

        <div
          aria-hidden="true"
          className="absolute bottom-16 left-8 top-10
                     hidden w-px bg-gradient-to-b
                     from-primary/60 via-primary/30
                     to-transparent sm:block
                     lg:left-[64px]"
        />

        <div className="space-y-5 sm:space-y-7">

          {experiences.map((exp, index) => {
            const info = companies[exp.company];

            const logo = info
              ? experienceLogos[info.key]
              : undefined;

            const color = info?.color ?? "#6366F1";

            const isOpen = openCompany === exp.company;
            const panelId = `experience-panel-${index}`;

            return (
              <article
                key={`${exp.company}-${exp.period}`}
                className="relative grid grid-cols-1
                           items-start gap-4
                           sm:grid-cols-[64px_minmax(0,1fr)]
                           sm:gap-5
                           lg:grid-cols-[128px_minmax(0,1fr)]
                           lg:gap-8"
              >

                {/* Company logo and employment years */}

                <div className="flex items-center gap-3
                                sm:flex-col sm:items-center">

                  <button
                    type="button"
                    onClick={() => toggleCompany(exp.company)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    aria-label={`Toggle ${exp.company} experience`}
                    className="relative flex h-16 w-28
                               cursor-pointer transition
                               hover:scale-[1.03]
                               focus-visible:ring-2
                               focus-visible:ring-primary/40
                               shrink-0 items-center
                               justify-center rounded-2xl
                               border bg-white p-3
                               shadow-lg sm:h-16
                               sm:w-16 sm:p-1.5
                               lg:h-24 lg:w-32 lg:p-3"
                    style={{
                      borderColor: `${color}55`
                    }}
                  >

                    {logo ? (
                      <Image
                        src={logo}
                        alt={`${exp.company} logo`}
                        width={180}
                        height={90}
                        unoptimized
                        className="max-h-full w-full
                                   object-contain"
                      />
                    ) : (
                      <span
                        className="text-sm font-bold"
                        style={{ color }}
                      >
                        {info?.initials ??
                          exp.company.slice(0, 2)}
                      </span>
                    )}

                  </button>

                  <span
                    className="rounded-full border
                               border-gray-200/70
                               bg-white/80 px-2 py-1.5
                               text-center text-[10px]
                               font-semibold
                               text-gray-600
                               dark:border-gray-800/70
                               dark:bg-gray-950
                               dark:text-gray-300
                               lg:text-xs"
                  >
                    {info?.years ?? exp.period}
                  </span>

                </div>

                {/* Always-visible experience card */}

                <motion.div
                  initial={
                    reduce
                      ? false
                      : { opacity: 0, y: 16 }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0
                  }}
                  viewport={{
                    once: true,
                    amount: 0.1
                  }}
                  transition={{
                    duration: reduce ? 0 : 0.5
                  }}
                  data-accent={(index % 6).toString()}
                  className="card-surface relative
                             min-w-0 overflow-hidden
                             p-5 sm:p-6 lg:p-8"
                >

                  {/* Company-colored accent */}

                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1"
                    style={{
                      backgroundColor: color
                    }}
                  />

                  {/* Clickable experience header */}

                  <button
                    type="button"
                    onClick={() => toggleCompany(exp.company)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="block w-full rounded-xl text-left
                               focus-visible:ring-2
                               focus-visible:ring-primary/40"
                  >

                  <div className="flex flex-wrap
                                  items-start justify-between
                                  gap-4">

                    <div className="min-w-0">

                      <h3 className="break-words text-xl
                                     font-bold tracking-tight
                                     text-gray-900
                                     dark:text-gray-100
                                     lg:text-2xl">
                        {exp.company}
                      </h3>

                      <p className="mt-2 text-sm
                                    font-semibold text-primary
                                    sm:text-lg">
                        {exp.role}
                      </p>

                    </div>

                    <div className="flex items-center gap-3">

                    {exp.period.includes("Present") && (
                      <span className="inline-flex
                                       items-center gap-2
                                       rounded-full
                                       bg-emerald-500/10
                                       px-3 py-1.5
                                       text-xs font-semibold
                                       text-emerald-700
                                       dark:text-emerald-400">

                        <span className="h-2 w-2
                                         rounded-full
                                         bg-emerald-500" />

                        Current

                      </span>
                    )}

                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{
                        duration: reduce ? 0 : 0.25
                      }}
                      className="inline-flex h-10 w-10
                                 shrink-0 items-center justify-center
                                 rounded-xl border border-primary/20
                                 bg-primary/5 text-primary"
                      aria-hidden="true"
                    >
                      <FiChevronDown className="text-xl" />
                    </motion.span>

                    </div>

                  </div>

                  {/* Employment dates and location */}

                  <div className="mt-4 flex flex-wrap
                                  gap-x-5 gap-y-3
                                  text-xs text-gray-600
                                  dark:text-gray-400
                                  sm:text-sm">

                    <span className="inline-flex
                                     items-center gap-2">

                      <FiCalendar className="shrink-0" />

                      {exp.period}

                    </span>

                    <span className="inline-flex
                                     items-center gap-2">

                      <FiMapPin className="shrink-0" />

                      {exp.location}

                    </span>

                  </div>

                  </button>

                  <div id={panelId}>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key={panelId}
                        initial={{
                          height: 0,
                          opacity: 0
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1
                        }}
                        exit={{
                          height: 0,
                          opacity: 0
                        }}
                        transition={{
                          duration: reduce ? 0 : 0.3,
                          ease: "easeInOut"
                        }}
                        className="overflow-hidden"
                      >

                  {/* Engineering impact metrics */}

                  {info?.metrics.length ? (
                    <div
                      className={`mt-6 grid gap-3 ${
                        info.metrics.length === 2
                          ? "sm:grid-cols-2"
                          : "sm:grid-cols-3"
                      }`}
                    >

                      {info.metrics.map(metric => (
                        <div
                          key={metric.label}
                          className="rounded-2xl border
                                     border-gray-200/70
                                     bg-white/60 p-4
                                     dark:border-gray-800/70
                                     dark:bg-black/20"
                        >

                          <p className="text-2xl
                                        font-extrabold
                                        tracking-tight
                                        text-primary">
                            {metric.value}
                          </p>

                          <p className="mt-1 text-xs
                                        leading-relaxed
                                        text-gray-600
                                        dark:text-gray-400">
                            {metric.label}
                          </p>

                        </div>
                      ))}

                    </div>
                  ) : null}

                  {/* Exact original experience bullets */}

                  <div className="mt-7 border-t
                                  border-gray-200/70
                                  pt-6
                                  dark:border-gray-800/70">

                    <h4 className="mb-4 text-xs
                                   font-bold uppercase
                                   tracking-wider
                                   text-gray-500
                                   dark:text-gray-400">
                      Engineering Contributions
                    </h4>

                    <ul className="space-y-4">

                      {exp.details.map(
                        (detail, bulletIndex) => (

                        <li
                          key={bulletIndex}
                          className="flex items-start gap-3"
                        >

                          <span
                            aria-hidden="true"
                            className="mt-2 h-2 w-2
                                       shrink-0 rounded-full
                                       bg-primary"
                          />

                          <p className="text-left text-sm
                                        leading-[1.8]
                                        text-gray-700
                                        dark:text-gray-200
                                        sm:text-base">

                            {detail}

                          </p>

                        </li>

                      ))}

                    </ul>

                  </div>

                  {/* All original technology tags */}

                  {exp.skills?.length ? (
                    <div className="mt-7 border-t
                                    border-gray-200/70
                                    pt-5
                                    dark:border-gray-800/70">

                      <h4 className="mb-3 text-xs
                                     font-bold uppercase
                                     tracking-wider
                                     text-gray-500
                                     dark:text-gray-400">
                        Technologies
                      </h4>

                      <div className="flex flex-wrap gap-2">

                        {exp.skills.map(skill => (
                          <span
                            key={skill}
                            className="rounded-full border
                                       border-gray-200/70
                                       bg-white/60
                                       px-3 py-1.5
                                       text-xs font-medium
                                       text-gray-700
                                       dark:border-gray-800/70
                                       dark:bg-black/20
                                       dark:text-gray-200"
                          >

                            {skill}

                          </span>
                        ))}

                      </div>

                    </div>
                  ) : null}

                      </motion.div>
                    )}
                  </AnimatePresence>
                  </div>

                </motion.div>

              </article>
            );
          })}

        </div>

      </div>

    </section>
  );
}
