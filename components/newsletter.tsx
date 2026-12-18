"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
export function Newsletter() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "success" | "pending" | "error">("idle")
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || submitting) return

    setSubmitting(true)
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      const payload = await response.json().catch(() => ({}))

      if (response.ok) {
        setStatus(payload.pending ? "pending" : "success")
        setEmail("")
        setTimeout(() => setStatus("idle"), 5000)
      } else {
        setStatus("error")
        setTimeout(() => setStatus("idle"), 5000)
      }
    } catch {
      setStatus("error")
      setTimeout(() => setStatus("idle"), 5000)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="newsletter"
      className="py-16 sm:py-20 px-5 bg-cream"
      aria-labelledby="newsletter-heading"
    >
      <div className="max-w-2xl mx-auto text-center">
        <h2 id="newsletter-heading" className="font-display text-3xl sm:text-4xl md:text-5xl text-[#3c2a2c] leading-tight text-balance">
          Not ready to book yet? Join the newsletter.
        </h2>
        <div className="hairline mx-auto mt-5 mb-6" />
        <p className="text-[#3c2a2c]/70 mb-8 leading-relaxed text-base sm:text-lg">
          Occasional notes on breaking habits, calming stress, and feeling more like yourself.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
          <label htmlFor="email-input" className="sr-only">
            Email address
          </label>
          <Input
            id="email-input"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 bg-white text-[#3c2a2c] placeholder:text-[#3c2a2c]/35 border border-[#ead5d1] focus-visible:ring-2 focus-visible:ring-[#8f5356]/40 py-6 px-5 rounded-full text-base"
            aria-describedby={status !== "idle" ? "newsletter-status" : undefined}
          />
          <Button
            type="submit"
            disabled={submitting}
            className="bg-[#8f5356] text-white hover:bg-[#734044] font-sans px-8 py-6 rounded-full shadow-none text-base"
          >
            Join the newsletter
          </Button>
        </form>

        {status === "success" && (
          <p id="newsletter-status" className="mt-5 text-sm text-[#2c5a3a]" role="status" aria-live="polite">
            Thank you. You&apos;re on the list.
          </p>
        )}
        {status === "pending" && (
          <p id="newsletter-status" className="mt-5 text-sm text-[#2c5a3a]" role="status" aria-live="polite">
            Thank you. Check your inbox to confirm.
          </p>
        )}
        {status === "error" && (
          <p id="newsletter-status" className="mt-5 text-sm text-[#8a3030]" role="alert" aria-live="polite">
            Something went wrong. Please try again.
          </p>
        )}

        <p className="text-[#3c2a2c]/45 text-sm mt-5 font-sans">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}
