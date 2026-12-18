import { SITE_NAME, SITE_TAGLINE } from "@/lib/site"
import { CONSULTATION_URL, primaryButtonClass } from "@/components/homepage"
import { LogoMark } from "@/components/logo-mark"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-sunburst">
      <div className="sun-field" aria-hidden="true">
        <div className="sun-rays" />
        <div className="sun-rays sun-rays-reverse" />
        <div className="sun-core" />
        <span className="sun-spark sun-spark-a" />
        <span className="sun-spark sun-spark-b" />
        <span className="sun-spark sun-spark-c" />
      </div>
      <div className="hero-veil" aria-hidden="true" />
      <div className="relative z-10 max-w-3xl mx-auto px-5 pt-28 sm:pt-32 md:pt-36 pb-20 sm:pb-24">
        <div className="flex flex-col items-center text-center">
          <h1 className="hero-line font-display brand-wordmark text-5xl sm:text-6xl md:text-7xl leading-[0.95]">
            {SITE_NAME}
          </h1>
          <p className="hero-line hero-delay-1 hero-credential mt-5">
            {SITE_TAGLINE}
          </p>
          <LogoMark className="logo-mark-hero" />
          <div className="hero-line hero-delay-2 hairline mx-auto mt-5" />
            <p className="hero-line hero-delay-2 mt-5 font-display italic text-3xl sm:text-4xl text-[#734044]">
              Your way forward starts here.
            </p>
            <p className="hero-line hero-delay-3 mt-3 text-sm sm:text-base tracking-[0.18em] uppercase text-[#3c2a2c]/70">
              Hypnosis · NLP Coaching
            </p>
            <div className="mt-8">
              <a
                href={CONSULTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${primaryButtonClass} cta-glow`}
              >
                Book your free consultation
              </a>
              <p className="mt-3 text-sm text-[#3c2a2c]/60">
                20 minutes. No pressure. Find out if hypnosis or NLP coaching is right for you.
              </p>
              <p className="mt-2 text-sm font-medium text-[#734044]">
                Founding client rate: the Freedom Intensive for $297 (regularly $497), for my first 5 clients only.
              </p>
            </div>
        </div>
      </div>
    </section>
  )
}
