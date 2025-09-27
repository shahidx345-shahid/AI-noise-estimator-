"use client"

import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"
import { motion } from "framer-motion"

export default function AboutPage() {
  return (
    <main>
      <SiteNavbar />
      <section className="container mx-auto px-4 py-12 md:py-16">
        <motion.h1
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-semibold text-balance"
        >
          About AuralGuard
        </motion.h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          We build AI-powered tools for acoustic awareness—helping offices, studios, and classrooms understand and
          reduce noise.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Mission", desc: "Bring clarity to noisy environments with privacy-first AI." },
            { title: "Approach", desc: "On-device capture, anonymized statistics, and concise insights." },
            { title: "Trust", desc: "No raw audio leaves your device; data ownership remains yours." },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="rounded-xl border bg-card p-6"
            >
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 rounded-xl border bg-card p-6">
          <h2 className="text-xl font-semibold">How it works</h2>
          <ol className="mt-3 text-sm text-muted-foreground list-decimal pl-5 space-y-2">
            <li>Capture mic input locally and compute volume levels in real time.</li>
            <li>Visualize trends and spikes with responsive charts and thresholds.</li>
            <li>Send only anonymized statistics to AI for summaries and suggestions.</li>
          </ol>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
