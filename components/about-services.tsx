"use client"

import { Card, CardDescription, CardTitle } from "@/components/ui/card"

const CONSULTATION_URL = "https://calendly.com/wildeasewellness/consultation"

const services = [
  {
    title: "Hypnosis + Coaching",
    href: "/hypnosis",
    description: "Personalized sessions that combine mindset coaching with hypnosis to help you break habits, build confidence, relax, sleep better, and go after your goals. In person in Nashville or virtual worldwide.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6" aria-hidden="true">
        <circle cx="12" cy="12" r="10" className="opacity-30" />
        <circle cx="12" cy="12" r="6" className="opacity-60" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    title: "Group Hypnosis & Guided Meditation",
    href: "/group-guided-meditation",
    description: "Relax, reset, and experience hypnosis in a welcoming group setting. Perfect for first-timers, friends, workplaces, and studios. Sessions focus on stress relief, better sleep, confidence, or motivation. Available in person in Nashville or virtually, 45–60 minutes.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6" aria-hidden="true">
        <path d="M12 3c2.5 3 4 5.5 4 8a4 4 0 11-8 0c0-2.5 1.5-5 4-8z" />
        <path d="M8 19c1.5-1 2.5-1.5 4-1.5s2.5.5 4 1.5" />
        <path d="M6 21c2-1.2 4-1.8 6-1.8s4 .6 6 1.8" />
      </svg>
    ),
  },
]

export function AboutServices() {
  return (
    <>
      <section id="about" className="py-16 sm:py-24 px-5 bg-cream">
        <div className="max-w-2xl mx-auto text-center">
          <p className="section-kicker">About</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#2c1a3a] mt-3 leading-tight">
            Hi, I&apos;m Ivy.
          </h2>
          <div className="hairline mx-auto mt-5 mb-6" />
          <div className="space-y-4 text-[#2c1a3a]/75 leading-relaxed text-base md:text-lg">
            <p>
              I&apos;m a certified hypnotist (American School of Hypnosis), musician, and audio engineer. I blend hypnosis, meditation, and sound to help you create real, lasting change.
            </p>
            <p>
              I know what it&apos;s like to feel stuck. Hypnosis helped me let go of habits I&apos;d carried for 16 years, and I&apos;ve seen how fast change can happen when you work with your mind instead of against it.
            </p>
            <p>
              Whether you want to break a habit, ease stress, sleep better, or step into a more confident version of yourself, I&apos;ll meet you where you are.
            </p>
            <p className="font-semibold text-[#2c1a3a]">
              Let&apos;s start with a free conversation.
            </p>
          </div>
          <a
            href={CONSULTATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#9a4a86] px-7 text-base font-medium text-white hover:bg-[#7e3b6d] transition-colors"
          >
            Book Your Free Consultation
          </a>
        </div>
      </section>

      <section id="services" className="py-16 sm:py-24 px-5 bg-blush">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10 sm:mb-14">
            <p className="section-kicker">What we offer</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#2c1a3a] mt-3 leading-tight">
              Services
            </h2>
            <div className="hairline mt-5" />
          </div>

          <div className="grid md:grid-cols-2 gap-5 max-w-3xl">
            {services.map((service) => (
              <a key={service.title} href={service.href} className="block group">
                <Card className="h-full border border-[#eadfd4] bg-white shadow-none hover:shadow-md hover:border-[#dcc9b8] transition-all duration-300">
                  <div className="p-6 sm:p-7">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f6eee6] text-[#9a4a86] mb-5">
                      {service.icon}
                    </div>
                    <CardTitle className="font-display text-2xl font-medium text-[#2c1a3a] mb-3 group-hover:text-[#9a4a86] transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-[#2c1a3a]/70 leading-relaxed text-[0.95rem]">
                      {service.description}
                    </CardDescription>
                  </div>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
