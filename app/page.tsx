import { SiteNavbar } from "@/components/site-navbar"
import { Hero } from "@/components/hero"
import { FeatureCards } from "@/components/feature-cards"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <main>
      <SiteNavbar />
      <Hero />
      <section className="container mx-auto px-4 py-16 md:py-24">
        <FeatureCards />
      </section>
      <section className="container mx-auto px-4 pb-20">
        <div className="rounded-xl border bg-card p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-balance">Bring clarity to noisy environments</h2>
          <p className="mt-3 text-muted-foreground">
            Offices, studios, classrooms—measure, visualize, and act with AI-driven insights.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="/detector"
              className="inline-flex items-center rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 w-full sm:w-auto justify-center text-center"
            >
              Try Live Detector
            </a>
            <a
              href="#features"
              className="inline-flex items-center rounded-md border px-5 py-3 text-sm font-medium hover:bg-secondary w-full sm:w-auto justify-center text-center"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
