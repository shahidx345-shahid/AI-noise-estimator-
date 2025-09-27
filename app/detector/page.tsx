import { SiteNavbar } from "@/components/site-navbar"
import { NoiseMeter } from "@/components/noise-meter"
import { SiteFooter } from "@/components/site-footer"

export default function DetectorPage() {
  return (
    <main>
      <SiteNavbar />
      <section className="container mx-auto px-4 py-10 md:py-14">
        <h1 className="text-3xl md:text-4xl font-semibold">Live Noise Detector</h1>
        <p className="mt-2 text-muted-foreground">
          Grant microphone permission to visualize sound levels in real-time and get AI insights.
        </p>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <NoiseMeter />
          </div>
          <aside className="lg:col-span-1">
            <div className="rounded-xl border bg-card p-4 md:p-5">
              <h2 className="text-lg font-medium">Tips</h2>
              <ul className="mt-3 list-disc pl-5 text-sm text-muted-foreground space-y-2">
                <li>For accurate readings, keep your device microphone unobstructed.</li>
                <li>Use a wired mic for studio-grade measurements.</li>
                <li>Thresholds help highlight excessive noise events.</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
