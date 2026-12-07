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
      <SectionHeading title="About Me" subtitle="How I think, what I build, and why it matters" />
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
            What interests me most about engineering is the
            work beneath the surface: how systems behave under
            pressure, how failures are handled, and how small
            design decisions shape the reliability of an entire
            product. My experience spans financial infrastructure,
            industrial intelligence and full-stack software.
            I enjoy connecting these disciplines with applied AI,
            not simply adding intelligence to applications, but
            making it useful, predictable and dependable.
            Beyond my professional work, I build personal tools,
            explore new technologies and contribute to open-source
            projects. I believe good engineering is measured by
            the problems it solves, not just the technologies it uses.
          </p>
        </div>
      </motion.div>
    </section>
  );
}