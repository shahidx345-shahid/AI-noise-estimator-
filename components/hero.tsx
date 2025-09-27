"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export function Hero() {
  return (
    <section className="container mx-auto px-4 pt-16 md:pt-24 pb-10 md:pb-16">
      <div className="text-center max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs font-medium text-muted-foreground tracking-widest uppercase"
        >
          AI for acoustic awareness
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-3 text-balance text-4xl md:text-6xl font-semibold"
        >
          Measure, visualize, and reduce noise with AI
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-muted-foreground"
        >
          Real-time dB monitoring, actionable insights, and alerting for offices, studios, and classrooms.
        </motion.p>
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/detector"
            className="inline-flex items-center rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 w-full sm:w-auto justify-center text-center"
          >
            Start detecting
          </Link>
          <Link
            href="#features"
            className="inline-flex items-center rounded-md border px-5 py-3 text-sm font-medium hover:bg-secondary w-full sm:w-auto justify-center text-center"
          >
            Explore features
          </Link>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mt-12 md:mt-16 rounded-xl border bg-card p-4 md:p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="rounded-lg border bg-background p-4">
            <div className="aspect-[16/10] rounded-md border bg-muted" aria-hidden />
          </div>
          <div className="text-left">
            <h3 className="text-xl font-semibold">Visual feedback that matters</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              See levels, spikes, and trends—optimized for clarity and quick actions.
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />
                Real-time dB meter with thresholds
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
                AI-powered summaries and suggestions
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-foreground" aria-hidden />
                Exportable data series
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
