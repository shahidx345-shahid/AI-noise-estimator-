"use client"

import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

const tiers = [
  {
    name: "Free",
    price: "$0",
    features: ["Live meter", "Basic insights", "Local-only data"],
    cta: "Get started",
    href: "/detector",
  },
  {
    name: "Pro",
    price: "$12/mo",
    features: ["Advanced insights", "Custom thresholds", "Export CSV"],
    cta: "Upgrade",
    href: "/detector",
  },
  {
    name: "Teams",
    price: "$29/mo",
    features: ["Shared dashboards", "Email alerts", "Priority support"],
    cta: "Contact sales",
    href: "/contact",
  },
]

export default function PricingPage() {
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
          Simple, transparent pricing
        </motion.h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          Start free and scale with advanced insights and team collaboration.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-baseline justify-between">
                    <span>{t.name}</span>
                    <span className="text-2xl font-semibold">{t.price}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={t.href}
                    className="mt-5 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                  >
                    {t.cta}
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
