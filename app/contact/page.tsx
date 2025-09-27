"use client"

import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"
import { ContactForm } from "@/components/contact-form"
import { motion } from "framer-motion"

export default function ContactPage() {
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
          Contact us
        </motion.h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          Questions about AuralGuard, pricing, or partnerships? Send us a message.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-xl border bg-card p-6">
            <ContactForm />
          </div>
          <aside className="md:col-span-1 rounded-xl border bg-card p-6">
            <h2 className="text-lg font-semibold">Reach us</h2>
            <ul className="mt-3 text-sm text-muted-foreground space-y-2">
              <li>Email: hello@example.com</li>
              <li>Support hours: Mon–Fri, 9am–6pm</li>
            </ul>
          </aside>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
