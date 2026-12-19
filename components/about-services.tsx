"use client"

import { Card, CardDescription, CardTitle } from "@/components/ui/card"

const CONSULTATION_URL = "https://calendly.com/awakenedwaywellness-info/30min"

const services = [
  {
    title: "Hypnosis + Coaching",
    href: "/hypnosis",
    description: "Personalized sessions that combine mindset coaching with hypnosis to help you break habits, build confidence, relax, sleep better, and go after your goals. In person in Nashville, TN, or online.",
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
    description: "Relax, reset, and experience hypnosis in a welcoming group setting. Perfect for first-timers, friends, workplaces, and studios. Sessions focus on stress relief, better sleep, confidence, or motivation. In person in Nashville, TN, or online, 45–60 minutes.",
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
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#3c2a2c] mt-3 leading-tight">
            Hi, I&apos;m Ivy.
          </h2>
          <div className="hairline mx-auto mt-5 mb-6" />
          <div className="space-y-4 text-[#3c2a2c]/75 leading-relaxed text-base md:text-lg">
            <p>
              I&apos;m a certified hypnotist and NLP practitioner. I work with people in Nashville and online.
            </p>
            <p>
              Hypnosis helped me break patterns I&apos;d carried for years. The habits that feel impossible usually aren&apos;t a willpower problem. They run on autopilot, in the subconscious, and that&apos;s where we work.
            </p>
            <p>
              NLP (Neuro-Linguistic Programming) looks at how your thoughts, words, and habits keep a pattern going. Together, we notice what&apos;s holding you back and build a new pattern that fits the life you want.
            </p>
            <p>
              If you&apos;re ready to let go of an old habit, feel calmer, or trust yourself again, start with a free conversation. No pressure. We&apos;ll see if this is the right fit.
            </p>
            <p className="font-semibold text-[#3c2a2c]">
              Let&apos;s talk about what&apos;s possible for you.
            </p>
          </div>
          <a
            href={CONSULTATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#8f5356] px-7 text-base font-medium text-white hover:bg-[#734044] transition-colors"
          >
            Book Your Free Consultation
          </a>
        </div>
      </section>

      <section id="services" className="py-16 sm:py-24 px-5 bg-blush">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10 sm:mb-14">
            <p className="section-kicker">What we offer</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#3c2a2c] mt-3 leading-tight">
              Services
            </h2>
            <div className="hairline mt-5" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service) => (
              <a key={service.title} href={service.href} className="block group">
                <Card className="h-full border border-[#ead5d1] bg-white shadow-none hover:shadow-md hover:border-[#dcc9b8] transition-all duration-300">
                  <div className="p-6 sm:p-7">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f7ebe8] text-[#8f5356] mb-5">
                      {service.icon}
                    </div>
                    <CardTitle className="font-display text-2xl font-medium text-[#3c2a2c] mb-3 group-hover:text-[#8f5356] transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-[#3c2a2c]/70 leading-relaxed text-[0.95rem]">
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
