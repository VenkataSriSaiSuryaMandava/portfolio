"use client";
import AboutStreaming from "./ui/AboutStreaming";

import { motion, useReducedMotion } from "framer-motion";
import { DeveloperWorkspace } from "@/components/ui/WorkspaceIllustrations";

export default function About() {
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-5 py-24
                 sm:px-8 lg:px-10"
    >
      <div className="grid grid-cols-1 items-start
                      gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.8fr)]
                      lg:gap-10">

        {/* Left-aligned heading */}

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduce ? 0 : 0.5 }}
          className="min-w-0 text-left lg:pt-2"
        >
          <div className="mb-5 h-1 w-12 rounded-full
                          bg-primary/80" />

          <h2 className="text-3xl font-extrabold
                         tracking-tight md:text-4xl">
            About Me
          </h2>

          <p className="mt-4 max-w-xs text-sm
                        leading-relaxed text-gray-600
                        dark:text-gray-400">
            My background, interests and approach
            to engineering.
          </p>
          <div className="mt-6">
            <DeveloperWorkspace />
          </div>
        </motion.div>

        {/* Wider, properly aligned biography */}

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduce ? 0 : 0.6 }}
          data-accent="1"
          className="card-surface w-full min-w-0
                     p-6 sm:p-8 lg:p-8"
        >

          <div className="space-y-4 text-left
                          text-base leading-[1.7]
                          text-gray-800 dark:text-gray-200
                          lg:text-justify">

            <p>
              I&#x27;m an AI &amp; Software Engineer focused on building scalable backend systems, full-stack applications, and reliable agentic AI solutions. My experience at Visa, Honeywell, and JPMorgan Chase spans payment infrastructure, distributed financial systems, industrial software, and intelligent workflow automation. I work primarily with Java, Python, C++, and TypeScript, leveraging Spring Boot, FastAPI, React, Kafka, and Kubernetes to build high-performance production software.
            </p>

            <p>
              My work combines traditional software engineering with modern AI capabilities, including multi-agent orchestration, MCP, advanced RAG, and AI evaluations using LangGraph, LangSmith, and DeepEval. At Visa, I&#x27;ve automated dispute workflows, reducing manual escalation time by 40%. At Honeywell, I built systems processing 10M+ daily events and accelerated root-cause triage by 35%, while at JPMorgan Chase, I engineered distributed banking services achieving sub-80ms latency. I emphasize system design, automated testing, AI-generated code verification, and production reliability throughout the engineering lifecycle.
            </p>

            <p>
              Beyond my professional work, I&#x27;m building Aegis AI, a privacy-first personal agent designed to simplify fragmented career and productivity workflows through intelligent automation and persistent context. I&#x27;ve also developed RoomieConnect, an AI-powered expense management platform, and contributed to open-source projects including Kubernetes and PyTorch. I enjoy taking end-to-end ownership of software products, from identifying problems and defining requirements to architecture, implementation, evaluation, and deployment, making AI-powered applications more reliable, practical, and useful.
            </p>

          </div>
        </motion.div>

      </div>
    <AboutStreaming />
    </section>
  );
}
