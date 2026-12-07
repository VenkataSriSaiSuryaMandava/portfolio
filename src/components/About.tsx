"use client";

import { motion } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';

/**
 * About section shares a concise professional summary.  Replace the
 * placeholder text with your own story and highlights.  The paragraph
 * reveals itself smoothly as it enters the viewport.
 */
export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <SectionHeading title="About Me" subtitle="My background, interests and approach to engineering" />
      <motion.div
        className="mx-auto mt-8 max-w-[70ch] rounded-3xl p-[1px] bg-gradient-to-r from-primary/25 via-sky-300/15 to-violet-300/15 shadow-lg shadow-black/5 dark:shadow-black/30"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        whileHover={{ y: -2 }}
      >
        <div className="rounded-3xl bg-white/45 dark:bg-black/25 backdrop-blur-xl p-6 sm:p-8">
          <p className="text-center text-lg leading-[1.75] text-gray-800 dark:text-gray-200">
            I'm an AI and Software Engineer with a background in
            distributed systems, full-stack development and applied
            artificial intelligence. My experience at Visa, Honeywell,
            JPMorgan Chase and Codegnan spans payment infrastructure,
            industrial intelligence and scalable software applications.
            I've worked on systems processing millions of daily
            transactions and telemetry events, built intelligent
            diagnostic workflows, and optimized distributed services
            for performance and reliability. I'm particularly interested
            in agentic AI, system design and building intelligent
            applications that remain dependable in real-world environments.
            Beyond my professional work, I enjoy developing personal
            projects, exploring emerging technologies and solving
            challenging engineering problems.
          </p>
        </div>
      </motion.div>
    </section>
  );
}