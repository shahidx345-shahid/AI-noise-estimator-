"use client"

import type React from "react"

import { useState } from "react"
import useSWRMutation from "swr/mutation"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

type Payload = { name: string; email: string; message: string }

async function sendMessage(url: string, { arg }: { arg: Payload }) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(arg),
  })
  if (!res.ok) throw new Error("Failed to send message")
  return res.json() as Promise<{ id: string }>
}

export function ContactForm() {
  const [form, setForm] = useState<Payload>({ name: "", email: "", message: "" })
  const { trigger, isMutating, data, error, reset } = useSWRMutation("/api/contact", sendMessage)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await trigger(form)
    setForm({ name: "", email: "", message: "" })
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="text-sm font-medium">
          Name
        </label>
        <Input
          id="name"
          required
          value={form.name}
          onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
          className="mt-1"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <Input
          id="email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
          className="mt-1"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <Textarea
          id="message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
          className="mt-1"
          placeholder="How can we help?"
        />
      </div>
      <div className="flex items-center gap-2">
        <Button type="submit" disabled={isMutating} className="bg-primary text-primary-foreground">
          {isMutating ? "Sending..." : "Send message"}
        </Button>
        {(data || error) && (
          <Button type="button" variant="outline" onClick={() => reset()}>
            Reset
          </Button>
        )}
      </div>
      {data && <p className="text-sm text-green-600">Message sent! Reference ID: {data.id}</p>}
      {error && <p className="text-sm text-destructive">Failed to send. Please try again.</p>}
    </form>
  )
}
