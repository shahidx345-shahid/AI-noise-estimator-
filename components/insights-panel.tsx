"use client"

import useSWRMutation from "swr/mutation"
import { Button } from "@/components/ui/button"

type Datum = { t: number; db: number }

async function postInsights(url: string, { arg }: { arg: { samples: number[]; sampleRateHz: number } }) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(arg),
  })
  if (!res.ok) throw new Error("Failed to generate insights")
  return res.json() as Promise<{ text: string; stats: Record<string, any> }>
}

export function InsightsPanel({ series }: { series: Datum[] }) {
  const { trigger, isMutating, data, error } = useSWRMutation("/api/insights", postInsights)

  const handleGenerate = async () => {
    // send last 30 seconds
    const cutoff = Date.now() - 30_000
    const slice = series.filter((d) => d.t >= cutoff)
    const samples = slice.map((d) => d.db)
    await trigger({ samples, sampleRateHz: 15 }) // approx chart fps
  }

  return (
    <div className="rounded-lg border p-4">
      <h3 className="text-lg font-semibold">AI Insights</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Sends anonymized statistics only. No raw audio leaves your device.
      </p>
      <div className="mt-3">
        <Button className="bg-primary text-primary-foreground" onClick={handleGenerate} disabled={isMutating}>
          {isMutating ? "Analyzing..." : "Generate Summary"}
        </Button>
      </div>
      {error && <p className="mt-3 text-sm text-destructive">Failed to analyze. Try again.</p>}
      {data && (
        <div className="mt-4 rounded-md border bg-card p-3 text-sm leading-6">
          <p className="font-medium">Summary</p>
          <p className="mt-1 text-pretty">{data.text}</p>
          <div className="mt-3 text-muted-foreground">
            <p>Stats (last 30s):</p>
            <ul className="mt-1 grid grid-cols-2 gap-1">
              <li>Avg: {Math.round((data.stats.avg ?? 0) * 10) / 10} dB</li>
              <li>Peak: {Math.round((data.stats.max ?? 0) * 10) / 10} dB</li>
              <li>p95: {Math.round((data.stats.p95 ?? 0) * 10) / 10} dB</li>
              <li>Spikes: {data.stats.spikes ?? 0}</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
