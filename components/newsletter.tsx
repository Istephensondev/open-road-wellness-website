"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
export function NewsletterForm({ id = "email-input" }: { id?: string }) {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "success" | "pending" | "error">("idle")
  const [submitting, setSubmitting] = useState(false)
  const statusId = `${id}-status`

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
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
        <label htmlFor={id} className="sr-only">
          Email address
        </label>
        <Input
          id={id}
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="flex-1 bg-white text-[#24352b] placeholder:text-[#24352b]/35 border border-[#d3e3d0] focus-visible:ring-2 focus-visible:ring-[#3d6b4a]/40 py-6 px-5 rounded-full text-base"
          aria-describedby={status !== "idle" ? statusId : undefined}
        />
        <Button
          type="submit"
          disabled={submitting}
          className="bg-[#3d6b4a] text-white hover:bg-[#2c5238] font-sans px-8 py-6 rounded-full shadow-none text-base"
        >
          Join the newsletter
        </Button>
      </form>

      {status === "success" && (
        <p id={statusId} className="mt-5 text-sm text-[#2c5a3a]" role="status" aria-live="polite">
          Thank you. You&apos;re on the list.
        </p>
      )}
      {status === "pending" && (
        <p id={statusId} className="mt-5 text-sm text-[#2c5a3a]" role="status" aria-live="polite">
          Thank you. Check your inbox to confirm.
        </p>
      )}
      {status === "error" && (
        <p id={statusId} className="mt-5 text-sm text-[#8a3030]" role="alert" aria-live="polite">
          Something went wrong. Please try again.
        </p>
      )}

      <p className="text-[#24352b]/45 text-sm mt-4 font-sans">
        We respect your privacy. Unsubscribe at any time.
      </p>
    </div>
  )
}

export function Newsletter() {
  return (
    <section
      id="newsletter"
      className="py-16 sm:py-20 px-5 bg-cream"
      aria-labelledby="newsletter-heading"
    >
      <div className="max-w-2xl mx-auto text-center">
        <h2 id="newsletter-heading" className="font-display text-3xl sm:text-4xl md:text-5xl text-[#24352b] leading-tight text-balance">
          Not ready to book yet? Join the newsletter.
        </h2>
        <div className="hairline mx-auto mt-5 mb-6" />
        <p className="text-[#24352b]/70 mb-8 leading-relaxed text-base sm:text-lg">
          Occasional notes on breaking habits, calming stress, and feeling more like yourself.
        </p>
        <NewsletterForm />
      </div>
    </section>
  )
}
