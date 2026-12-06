"use client"

import { LOGO_SRC, SITE_LOCATION, SITE_NAME, SITE_TAGLINE } from "@/lib/site"

const CONSULTATION_URL = "https://calendly.com/wildeasewellness/consultation"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-sunburst">
      <div className="relative z-10 max-w-3xl mx-auto px-5 pt-28 sm:pt-32 md:pt-36 pb-20 sm:pb-24 md:pb-28 text-center">
        <img
          src={LOGO_SRC}
          alt={`${SITE_NAME} logo`}
          className="mx-auto h-28 w-28 sm:h-32 sm:w-32 md:h-36 md:w-36 rounded-full shadow-[0_18px_50px_rgba(44,26,58,0.12)]"
        />

        <p className="section-kicker mt-8">{SITE_NAME}</p>

        <h1 className="font-display text-[2.35rem] sm:text-5xl md:text-6xl text-[#2c1a3a] leading-[1.12] mt-4 text-balance">
          {SITE_TAGLINE.charAt(0).toUpperCase() + SITE_TAGLINE.slice(1)}
        </h1>

        <p className="mt-5 text-[#2c1a3a]/70 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto text-pretty">
          I&apos;m Ivy, a certified hypnotist and musician. Hypnosis helped me let go of cigarettes, weed, and drinking after 16 years. Let&apos;s talk about what it could do for you.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-lg sm:max-w-none mx-auto">
          <a
            href={CONSULTATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#9a4a86] px-6 sm:px-8 text-base font-medium text-white hover:bg-[#7e3b6d] transition-colors"
          >
            Book Your Free Consultation
          </a>
          <a
            href="#newsletter"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#2c1a3a]/15 bg-white/70 px-6 sm:px-8 text-base font-medium text-[#2c1a3a] hover:bg-white transition-colors"
          >
            Join the Mailing List
          </a>
        </div>
      </div>
    </section>
  )
}
