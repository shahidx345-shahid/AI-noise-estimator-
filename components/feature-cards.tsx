"use client"

import { motion } from "framer-motion"

const features = [
  {
    title: "Real-time Meter",
    desc: "Low-latency readings with adjustable averaging and thresholds.",
  },
  {
    title: "AI Insights",
    desc: "Plain-language summaries and actionable recommendations.",
  },
  {
    title: "Secure & Private",
    desc: "Audio stays on-device; only statistics are sent for insights.",
  },
]

export function FeatureCards() {
  return (
    <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
      {features.map((f, i) => (
        <motion.div
          key={f.title}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.07 }}
          className="rounded-xl border bg-card p-5 md:p-6 hover:shadow-sm"
        >
          <h3 className="text-lg font-semibold">{f.title}</h3>
          <p className="mt-2 text-muted-foreground text-sm">{f.desc}</p>
        </motion.div>
      ))}
    </div>
  )
}
