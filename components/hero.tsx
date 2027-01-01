import { CONSULTATION_URL, SESSION_URL, SITE_NAME, SITE_TAGLINE } from "@/lib/site"
import { primaryButtonClass, secondaryButtonClass } from "@/components/homepage"
import { NewsletterForm } from "@/components/newsletter"

export function Hero() {
  return (
    <section className="relative overflow-hidden path-sky">
      <div className="path-scene" aria-hidden="true">
        <div className="path-rays" />
        <div className="path-sun" />
        <div className="path-road">
          <span className="path-edge path-edge-left" />
          <span className="path-edge path-edge-right" />
          <span className="path-dashes" />
        </div>
      </div>
      <div className="hero-veil" aria-hidden="true" />
      <div className="relative z-10 max-w-3xl mx-auto px-5 pt-28 sm:pt-32 md:pt-36 pb-44 sm:pb-52">
        <div className="flex flex-col items-center text-center">
          <h1 className="hero-line font-display brand-wordmark text-4xl sm:text-6xl md:text-7xl leading-[1.02] text-balance">
            {SITE_NAME}
          </h1>
          <p className="hero-line hero-delay-1 hero-credential mt-5">
            {SITE_TAGLINE}
          </p>
          <div className="hero-line hero-delay-2 hairline mx-auto mt-5" />
          <p className="hero-line hero-delay-2 mt-5 font-display italic text-3xl sm:text-4xl text-[#2c5238]">
            Your way forward starts here.
          </p>
          <p className="hero-line hero-delay-3 mt-3 text-sm sm:text-base tracking-[0.18em] uppercase text-[#24352b]/70">
            Hypnosis · NLP Coaching
          </p>
          <div className="mt-8">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={SESSION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${primaryButtonClass} cta-glow`}
              >
                Book a session
              </a>
              <a
                href={CONSULTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryButtonClass}
              >
                Book a free consultation
              </a>
            </div>
            <p className="mt-3 text-sm text-[#24352b]/60">
              A session is a 60-minute hypnosis appointment. A consultation is a free 20-minute call to see if we are a fit.
            </p>
            <p className="mt-2 text-sm font-medium text-[#2c5238]">
              Founding client rate: the Freedom Intensive for $297 (regularly $497), for my first 5 clients only.
            </p>
            <div className="mt-6 w-full">
              <NewsletterForm id="hero-email" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
