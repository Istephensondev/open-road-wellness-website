"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SITE_NAME } from "@/lib/site"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      try {
        const response = await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        })

        if (response.ok) {
          setStatus("success")
          setEmail("")
          setTimeout(() => setStatus("idle"), 5000)
        } else {
          setStatus("error")
          setTimeout(() => setStatus("idle"), 5000)
        }
      } catch {
        setStatus("error")
        setTimeout(() => setStatus("idle"), 5000)
      }
    }
  }

  return (
    <section
      id="newsletter"
      className="py-16 sm:py-20 px-5 bg-cream"
      aria-labelledby="newsletter-heading"
    >
      <div className="max-w-2xl mx-auto text-center">
        <p className="section-kicker">Stay connected</p>
        <h2 id="newsletter-heading" className="font-display text-3xl sm:text-4xl md:text-5xl text-[#2c1a3a] mt-3 leading-tight text-balance">
          Join the newsletter
        </h2>
        <div className="hairline mx-auto mt-5 mb-6" />
        <p className="text-[#2c1a3a]/70 mb-8 leading-relaxed text-base sm:text-lg">
          Monthly notes on hypnosis, meditation, and offerings from {SITE_NAME}.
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
            className="flex-1 bg-white text-[#2c1a3a] placeholder:text-[#2c1a3a]/35 border border-[#eadfd4] focus-visible:ring-2 focus-visible:ring-[#9a4a86]/40 py-6 px-5 rounded-full text-base"
            aria-describedby={status !== "idle" ? "newsletter-status" : undefined}
          />
          <Button
            type="submit"
            className="bg-[#9a4a86] text-white hover:bg-[#7e3b6d] font-sans px-8 py-6 rounded-full shadow-none text-base"
          >
            Subscribe
          </Button>
        </form>

        {status === "success" && (
          <p id="newsletter-status" className="mt-5 text-sm text-[#2c5a3a]" role="status" aria-live="polite">
            Thank you for subscribing.
          </p>
        )}
        {status === "error" && (
          <p id="newsletter-status" className="mt-5 text-sm text-[#8a3030]" role="alert" aria-live="polite">
            Something went wrong. Please try again.
          </p>
        )}

        <p className="text-[#2c1a3a]/45 text-sm mt-5 font-sans">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}
