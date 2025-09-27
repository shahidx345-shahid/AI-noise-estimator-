import { NextResponse } from "next/server"

function isValidEmail(email: string) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const name = String(body?.name || "").trim()
  const email = String(body?.email || "").trim()
  const message = String(body?.message || "").trim()

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 })
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 })
  }

  const id = Math.random().toString(36).slice(2, 10)
  return NextResponse.json({ id })
}
