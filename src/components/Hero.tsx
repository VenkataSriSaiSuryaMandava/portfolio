"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion
} from "framer-motion";
import {
  FiArrowUpRight,
  FiDownload,
  FiMapPin
} from "react-icons/fi";
import MeshGradient from "@/components/ui/MeshGradient";

const phrases = [
  "Building Agentic AI Systems",
  "Engineering Scalable Distributed Systems",
  "Developing Intelligent Full-Stack Applications"
];

export default function Hero() {
  const reduce = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;

    const interval = window.setInterval(() => {
      setPhraseIndex(
        (previous) => (previous + 1) % phrases.length
      );
    }, 3000);

    return () => window.clearInterval(interval);
  }, [reduce]);

  const actionClass =
    "flex min-h-[58px] w-full items-center " +
    "justify-center gap-2 rounded-2xl bg-primary " +
    "px-4 py-3 text-sm font-semibold text-white " +
    "shadow-md shadow-primary/20 transition-colors " +
    "hover:bg-primary/90 " +
    "focus-visible:ring-2 focus-visible:ring-primary/50";

  const statusClass =
    "flex min-h-[58px] w-full items-center gap-3 " +
    "rounded-2xl border border-emerald-500/25 " +
    "bg-emerald-500/10 px-4 py-3";

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center
                 overflow-hidden px-5 pb-20 pt-32
                 sm:px-8 lg:px-12"
    >
      <MeshGradient />

      <div className="relative z-10 mx-auto grid w-full
                      max-w-6xl grid-cols-1 items-center
                      gap-10 lg:grid-cols-[0.85fr_1.15fr]
                      lg:gap-16">

        {/* Large profile photograph */}

        <motion.div
          initial={reduce ? false : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduce ? 0 : 0.6 }}
          className="mx-auto w-full max-w-[400px]"
        >
          <div className="rounded-[2rem] bg-gradient-to-br
                          from-primary/40 via-secondary/25
                          to-emerald-400/30 p-[2px]
                          shadow-2xl shadow-primary/10">

            <div className="relative aspect-[4/5]
                            overflow-hidden rounded-[calc(2rem-2px)]
                            bg-white/50 dark:bg-black/30">

              <Image
                src="/profile.png"
                alt="Venkata Sri Sai Surya Mandava"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 400px"
                className="object-cover object-center"
              />

            </div>
          </div>
        </motion.div>

        {/* Professional identity */}

        <motion.div
          initial={reduce ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: reduce ? 0 : 0.6,
            delay: reduce ? 0 : 0.1
          }}
          className="min-w-0 text-center lg:text-left"
        >

          <h1 className="text-4xl font-extrabold
                         leading-[1.12] tracking-tight
                         text-gray-900 dark:text-gray-100
                         sm:text-5xl">

            <span className="block">
              Venkata Sri Sai Surya
            </span>

            <span className="block">
              Mandava
            </span>

          </h1>

          <h2 className="mt-5 text-xl font-bold
                         text-gray-800 dark:text-gray-200
                         sm:text-2xl lg:text-3xl">
            AI &amp; Software Engineer
          </h2>

          {/* Animated engineering specialties */}

          <div className="mt-3 flex min-h-[64px]
                          items-start justify-center
                          lg:justify-start">

            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={phraseIndex}
                initial={
                  reduce
                    ? { opacity: 1 }
                    : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduce
                    ? { opacity: 1 }
                    : { opacity: 0, y: -8 }
                }
                transition={{
                  duration: reduce ? 0 : 0.3
                }}
                className="text-base font-medium
                           text-primary sm:text-lg"
              >
                {phrases[phraseIndex]}
              </motion.p>
            </AnimatePresence>

          </div>

          {/* Two-column action and status cards */}

          <div className="mt-5 grid grid-cols-1
                          gap-3 sm:grid-cols-2">

            {/* Filled action buttons */}

            <div className="grid gap-3">

              <a
                href="#projects"
                className={actionClass}
              >
                Explore My Work
                <FiArrowUpRight aria-hidden="true" />
              </a>

              <a
                href="/resume.pdf"
                download
                className={actionClass}
              >
                Download My Resume
                <FiDownload aria-hidden="true" />
              </a>

            </div>

            {/* Matching information cards */}

            <div className="grid gap-3">

              <div className={statusClass}>
                <span className="relative flex h-3 w-3 shrink-0">
                  <span className="absolute inline-flex h-full
                                   w-full animate-ping rounded-full
                                   bg-emerald-400 opacity-40" />
                  <span className="relative inline-flex h-3 w-3
                                   rounded-full bg-emerald-500" />
                </span>

                <div className="text-left">
                  <p className="text-xs text-emerald-700
                                dark:text-emerald-400">
                    Availability
                  </p>
                  <p className="text-sm font-semibold
                                text-gray-800 dark:text-gray-100">
                    Open to Opportunities
                  </p>
                </div>
              </div>

              <div className={statusClass}>

                <FiMapPin
                  aria-hidden="true"
                  className="shrink-0 text-lg
                             text-emerald-600
                             dark:text-emerald-400"
                />

                <div className="text-left">
                  <p className="text-xs text-emerald-700
                                dark:text-emerald-400">
                    Location
                  </p>
                  <p className="text-sm font-semibold
                                text-gray-800 dark:text-gray-100">
                    Fremont, California
                  </p>
                </div>

              </div>

            </div>

          </div>

        </motion.div>
      </div>
    </section>
  );
}
