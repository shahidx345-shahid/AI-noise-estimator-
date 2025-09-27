import { NextResponse } from "next/server"
import { generateText } from "ai"

function statsFrom(samples: number[]) {
  const n = samples.length || 1
  const sorted = [...samples].sort((a, b) => a - b)
  const sum = samples.reduce((a, b) => a + b, 0)
  const avg = sum / n
  const max = Math.max(0, ...samples)
  const p95 = sorted[Math.floor(0.95 * (n - 1))] ?? 0
  let spikes = 0
  for (let i = 1; i < samples.length; i++) {
    if (samples[i] - samples[i - 1] > 15) spikes++
  }
  return { n, avg, max, p95, spikes }
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const samples: number[] = Array.isArray(body?.samples) ? body.samples : []
  const sampleRateHz = Number(body?.sampleRateHz) || 15

  const stats = statsFrom(samples)

  const { text } = await generateText({
    model: "openai/gpt-5-mini",
    prompt: `
You are an acoustics assistant. Based on the following recent noise statistics (values approximate A-weighted dB from 0-100 scale),
write a concise, plain-language summary and 3 practical suggestions to reduce noise if needed.
Keep it under 180 words. Avoid marketing tone.

Samples: ${samples.length}
Sample rate: ${sampleRateHz} Hz
Average: ${stats.avg.toFixed(1)} dB
95th percentile: ${stats.p95.toFixed(1)} dB
Peak: ${stats.max.toFixed(1)} dB
Detected spikes: ${stats.spikes}
`,
  })

  return NextResponse.json({ text, stats })
}
