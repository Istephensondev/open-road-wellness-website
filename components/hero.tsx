import { SITE_NAME } from "@/lib/site"
import { CONSULTATION_URL, primaryButtonClass } from "@/components/homepage"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-sunburst">
      <div className="relative z-10 max-w-3xl mx-auto px-5 pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-20 text-center">
        <h1 className="font-display brand-wordmark text-4xl sm:text-5xl leading-[1.05]">
          {SITE_NAME}
        </h1>
        <p className="font-display italic text-2xl sm:text-3xl text-[#9a4a86] mt-5">
          Your way forward starts here.
        </p>
        <p className="mt-3 text-[#2c1a3a] text-base sm:text-lg tracking-wide">
          Hypnosis · NLP Coaching
        </p>
        <div className="mt-8">
          <a
            href={CONSULTATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={primaryButtonClass}
          >
            Book your free consultation
          </a>
          <p className="mt-3 text-sm text-[#2c1a3a]/60">
            20 minutes. No pressure. Find out if hypnosis or NLP coaching is right for you.
          </p>
          <p className="mt-2 text-sm font-medium text-[#7e3b6d]">
            Founding client rate: the Freedom Intensive for $297 (regularly $497), for my first 5 clients only.
          </p>
        </div>
      </div>
    </section>
  )
}
