"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { SITE_EMAIL, SITE_LOCATION, SITE_PHONE, SITE_PHONE_E164 } from "@/lib/site"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: ""
  })
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")

  const consultationUrl = "https://calendly.com/wildeasewellness/consultation"
  const bookSessionUrl = "https://calendly.com/wildeasewellness/new-meeting"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.message) {
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        })

        if (response.ok) {
          setStatus("success")
          setFormData({ name: "", email: "", service: "", message: "" })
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const fieldClass =
    "w-full bg-[#fbf8f4] text-[#2c1a3a] placeholder:text-[#2c1a3a]/35 border border-[#eadfd4] focus-visible:ring-2 focus-visible:ring-[#9a4a86]/40 py-5 px-4 rounded-xl text-base"

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 px-5 bg-blush"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-5xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-start">
        <div>
          <p className="section-kicker">Get started</p>
          <h2 id="contact-heading" className="font-display text-3xl sm:text-4xl md:text-5xl text-[#2c1a3a] mt-3 leading-tight">
            Let&apos;s connect
          </h2>
          <div className="hairline mt-5 mb-6" />
          <p className="text-[#2c1a3a]/70 leading-relaxed text-base md:text-lg mb-8">
            Schedule a consultation, book a session, or send a note about hypnosis or meditation.
          </p>

          <div className="flex flex-col gap-3 mb-8">
            <a
              href={bookSessionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-12 rounded-full bg-[#9a4a86] text-white hover:bg-[#7e3b6d] px-6 text-base font-medium transition-colors"
            >
              Book a Session
            </a>
            <a
              href={consultationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-12 rounded-full border border-[#2c1a3a]/15 bg-white text-[#2c1a3a] hover:bg-[#fbf8f4] px-6 text-base font-medium transition-colors"
            >
              Schedule a Consultation
            </a>
          </div>

          <div className="space-y-3 text-[#2c1a3a]/70 text-sm sm:text-base leading-relaxed">
            <p>Based in {SITE_LOCATION}. Serving Nashville, Middle Tennessee, and clients virtually worldwide.</p>
            <p>
              <a href={`tel:${SITE_PHONE_E164}`} className="text-[#9a4a86] hover:underline">{SITE_PHONE}</a>
            </p>
            <p>
              <a href={`mailto:${SITE_EMAIL}`} className="text-[#9a4a86] hover:underline break-all">{SITE_EMAIL}</a>
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#eadfd4] rounded-2xl p-5 sm:p-8">
          <p className="text-sm text-[#2c1a3a]/50 mb-6">Or send a message</p>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-[#2c1a3a] text-sm font-medium mb-2">
                  Your Name
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Jane Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-[#2c1a3a] text-sm font-medium mb-2">
                  Email Address
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="jane@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={fieldClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="service" className="block text-[#2c1a3a] text-sm font-medium mb-2">
                Service Interest
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={`${fieldClass} min-h-12 py-3 appearance-none cursor-pointer`}
              >
                <option value="">Select a service...</option>
                <option value="consultation">Free Consultation</option>
                <option value="single-session">Single Session ($100)</option>
                <option value="three-week">3-Week Program ($250)</option>
                <option value="premium">Premium Transformation ($550)</option>
                <option value="guided-meditation">Group Hypnosis & Guided Meditation</option>
                <option value="other">Other / Not Sure</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-[#2c1a3a] text-sm font-medium mb-2">
                Your Message
              </label>
              <Textarea
                id="message"
                name="message"
                placeholder="Tell me a little about what you're hoping to achieve..."
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className={`${fieldClass} py-3 resize-none`}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-[#9a4a86] text-white hover:bg-[#7e3b6d] font-sans py-6 rounded-full shadow-none text-base font-medium"
            >
              Send Message
            </Button>
          </form>

          {status === "success" && (
            <div
              className="mt-5 flex items-center justify-center gap-2 bg-[#eef6ee] rounded-xl px-6 py-4"
              role="status"
              aria-live="polite"
            >
              <span className="text-[#2c5a3a] font-sans text-sm">Thank you. I&apos;ll be in touch soon.</span>
            </div>
          )}

          {status === "error" && (
            <div
              className="mt-5 flex items-center justify-center gap-2 bg-[#f8ecec] rounded-xl px-6 py-4"
              role="alert"
              aria-live="polite"
            >
              <span className="text-[#8a3030] font-sans text-sm">Something went wrong. Please try again.</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
