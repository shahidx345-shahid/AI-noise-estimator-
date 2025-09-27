"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { InsightsPanel } from "./insights-panel"
import dynamic from "next/dynamic"

// Recharts should render only on client
const ResponsiveContainer = dynamic(async () => (await import("recharts")).ResponsiveContainer, { ssr: false })
const LineChart = dynamic(async () => (await import("recharts")).LineChart, { ssr: false })
const Line = dynamic(async () => (await import("recharts")).Line, { ssr: false })
const YAxis = dynamic(async () => (await import("recharts")).YAxis, { ssr: false })
const XAxis = dynamic(async () => (await import("recharts")).XAxis, { ssr: false })
const Tooltip = dynamic(async () => (await import("recharts")).Tooltip, { ssr: false })

type Datum = { t: number; db: number }

export function NoiseMeter() {
  const [running, setRunning] = useState(false)
  const [threshold, setThreshold] = useState(60)
  const [currentDb, setCurrentDb] = useState<number>(0)
  const [series, setSeries] = useState<Datum[]>([])
  const [peak, setPeak] = useState<number>(0)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  // Audio nodes
  const audioRef = useRef<{
    ctx?: AudioContext
    analyser?: AnalyserNode
    dataArray?: Float32Array
    source?: MediaStreamAudioSourceNode
    raf?: number
  }>({})

  const now = useMemo(() => () => Date.now(), [])

  useEffect(() => {
    return () => stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function start() {
    if (running) return
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false })
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 2048
      const source = ctx.createMediaStreamSource(stream)
      source.connect(analyser)
      const dataArray = new Float32Array(analyser.fftSize)
      audioRef.current = { ctx, analyser, source, dataArray }

      const loop = () => {
        analyser.getFloatTimeDomainData(dataArray)
        let sumSquares = 0
        for (let i = 0; i < dataArray.length; i++) sumSquares += dataArray[i] * dataArray[i]
        const rms = Math.sqrt(sumSquares / dataArray.length)
        const db = Math.max(-100, 20 * Math.log10(rms || 1e-8)) + 100 // normalize to 0..100ish
        const clamped = Math.max(0, Math.min(100, db))

        setCurrentDb(clamped)
        setPeak((p) => Math.max(p, clamped))
        setSeries((prev) => {
          const next: Datum[] = [...prev, { t: now(), db: Math.round(clamped * 10) / 10 }]
          // keep last ~60s @ ~15fps
          const cutoff = now() - 60_000
          while (next.length && next[0].t < cutoff) next.shift()
          return next
        })

        drawCanvas(clamped)
        audioRef.current.raf = requestAnimationFrame(loop)
      }
      setRunning(true)
      loop()
    } catch (e) {
      console.error("[v0] mic permission/start error:", e)
    }
  }

  function stop() {
    setRunning(false)
    if (audioRef.current?.raf) cancelAnimationFrame(audioRef.current.raf)
    audioRef.current?.ctx?.close().catch(() => {})
    audioRef.current = {}
  }

  function drawCanvas(level: number) {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const w = canvas.width
    const h = canvas.height
    ctx.clearRect(0, 0, w, h)

    // Background
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--background")
    ctx.fillRect(0, 0, w, h)

    // Bar
    const pct = level / 100
    const barHeight = h * pct
    const primary = getComputedStyle(document.documentElement).getPropertyValue("--primary")
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent")
    ctx.fillStyle = level >= threshold ? accent : primary
    ctx.fillRect(0, h - barHeight, w, barHeight)

    // Threshold line
    const thH = h * (threshold / 100)
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--border")
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(0, h - thH)
    ctx.lineTo(w, h - thH)
    ctx.stroke()
  }

  return (
    <div className="rounded-xl border bg-card">
      <div className="p-4 md:p-5 border-b">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Current level</p>
            <p className="text-3xl font-semibold">{Math.round(currentDb)} dB</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Peak</p>
            <p className="text-3xl font-semibold">{Math.round(peak)} dB</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
          <div className="col-span-2">
            <div className="aspect-[5/2] rounded-lg border bg-background overflow-hidden">
              <canvas ref={canvasRef} width={1200} height={480} className="h-full w-full" />
            </div>
          </div>
          <div className="col-span-1">
            <div className="rounded-lg border p-3">
              <label htmlFor="threshold" className="text-sm font-medium">
                Noise threshold: {threshold} dB
              </label>
              <input
                id="threshold"
                type="range"
                min={30}
                max={95}
                step={1}
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="mt-2 w-full accent-[var(--accent)]"
                aria-label="Noise threshold"
              />
              <div className="mt-3 flex gap-2">
                {!running ? (
                  <Button className="bg-primary text-primary-foreground" onClick={start}>
                    Start
                  </Button>
                ) : (
                  <Button variant="outline" onClick={stop}>
                    Stop
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chart + Insights */}
      <div className="p-4 md:p-5">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="rounded-lg border p-3">
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={series}>
                    <XAxis dataKey="t" tick={false} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 100]} tickCount={6} width={35} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        background: "var(--color-card)",
                        border: "1px solid var(--color-border)",
                        color: "var(--color-foreground)",
                      }}
                      formatter={(value: any) => [`${value} dB`, "Level"]}
                    />
                    <Line
                      type="monotone"
                      dataKey="db"
                      stroke="var(--color-primary)"
                      dot={false}
                      strokeWidth={2}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          <div className="lg:col-span-1">
            <InsightsPanel series={series} />
          </div>
        </div>
      </div>
    </div>
  )
}
