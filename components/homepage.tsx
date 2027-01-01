import { CONSULTATION_URL, SESSION_URL, SITE_EMAIL, SITE_PHONE, SITE_PHONE_E164 } from "@/lib/site"

export { CONSULTATION_URL, SESSION_URL }

export const primaryButtonClass =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-[#3d6b4a] px-6 sm:px-8 text-base font-medium text-white hover:bg-[#2c5238] transition-colors text-center"

export const secondaryButtonClass =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-[#24352b]/15 bg-white px-6 sm:px-8 text-base font-medium text-[#24352b] hover:bg-[#f4f7f1] transition-colors text-center"

export function PhotoSpot({ className = "" }: { className?: string }) {
  return (
    <div className={`portrait-frame ${className}`}>
      <img
        src="/images/ivy-headshot.jpg"
        alt="Ivy"
        className="aspect-[3/4] w-full object-cover object-center"
      />
    </div>
  )
}

const steps = [
  {
    title: "Free 20-minute consultation.",
    body: "We talk about what you want to change, answer your questions about hypnosis, and see if it’s a good fit. No pressure.",
  },
  {
    title: "Your personalized session.",
    body: "Using hypnosis and NLP, we work with your subconscious mind to release the old pattern and build a new one. You stay aware and in control the whole time.",
  },
  {
    title: "Keep the change going.",
    body: "You leave with a personal recording to listen to at home, plus follow-up support to make the change last.",
  },
]

const offers = [
  {
    name: "Free Consultation",
    price: "$0",
    detail: null,
    description: "20-minute call to talk about your goal, answer your questions and see if we’re a fit",
    signature: false,
    cta: "Book a free consultation",
    href: CONSULTATION_URL,
  },
  {
    name: "Freedom Intensive (Signature)",
    price: "$297",
    detail: "founding rate (regularly $497), or 2 payments of $149",
    description: "2-hour personalized session combining hypnosis, NLP and coaching; a custom hypnosis recording made for you; a 30-minute follow-up session; and the 90-Day Freedom Promise",
    signature: true,
    cta: "Book a free consultation",
    href: CONSULTATION_URL,
  },
  {
    name: "Single Session",
    price: "$120",
    detail: null,
    description: "A 60-minute hypnosis session for a smaller goal, or a tune-up after your Intensive",
    signature: false,
    cta: "Book a session",
    href: SESSION_URL,
  },
]

const questions = [
  {
    q: "Will I lose control or do something embarrassing?",
    a: "No. Hypnosis isn’t stage hypnosis. You stay aware, hear everything, and can open your eyes at any time. It feels like deep relaxation with focused attention.",
  },
  {
    q: "What if I can’t be hypnotized?",
    a: "Everyone experiences trance naturally, like when you get lost in a book or drive somewhere on autopilot. Hypnosis simply guides you into that state on purpose.",
  },
  {
    q: "How many sessions will I need?",
    a: "Many people notice a shift after one session. Some goals benefit from a few. We’ll talk about what fits you during your free consultation.",
  },
  {
    q: "Do you offer sessions online?",
    a: "Yes. Sessions work just as well over video from the comfort of your home.",
  },
  {
    q: "What is NLP?",
    a: "Neuro-Linguistic Programming looks at how your thoughts, words and habits connect. It gives you practical tools to change the patterns that hold you back.",
  },
]

export function Willpower() {
  return (
    <section className="rise py-16 sm:py-24 px-5 bg-blush">
      <div className="max-w-2xl mx-auto">
        <p className="section-kicker">Why willpower isn&apos;t enough</p>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#24352b] mt-3 leading-tight">
          You know what you want to change. So why does it feel so hard?
        </h2>
        <div className="hairline mt-5 mb-6" />
        <div className="space-y-4 text-[#24352b]/75 text-base md:text-lg leading-relaxed">
          <p>
            It&apos;s not about willpower, and it&apos;s not about you. Most habits live in the subconscious, the part of your mind that runs on autopilot and holds on to what feels familiar. Willpower tries to argue with it. Hypnosis gently speaks to it. When your subconscious learns a new pattern, change starts to feel natural.
          </p>
        </div>
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section className="rise py-16 sm:py-24 px-5 bg-cream">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#24352b] leading-tight">
          How it works
        </h2>
        <div className="hairline mt-5 mb-10" />
        <ol className="grid md:grid-cols-3 gap-5">
          {steps.map((step, index) => (
            <li key={step.title} className="soft-card rounded-2xl border border-[#d3e3d0] bg-white p-6 sm:p-7">
              <p className="step-mark font-display text-4xl text-[#3d6b4a] leading-none">{index + 1}</p>
              <h3 className="font-display text-2xl text-[#24352b] mt-4">{step.title}</h3>
              <p className="mt-3 text-[#24352b]/75 leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function FreedomIntensive() {
  return (
    <section id="freedom" className="rise py-16 sm:py-24 px-5 bg-blush">
      <div className="max-w-6xl mx-auto">
        <p className="section-kicker">Hypnosis in Nashville and online</p>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#24352b] mt-3 leading-tight">
          The Freedom Intensive
        </h2>
        <div className="hairline mt-5 mb-6" />
        <p className="max-w-2xl text-[#24352b]/75 text-base md:text-lg leading-relaxed mb-10">
          The Freedom Intensive: one focused session designed to break the pattern for good.
        </p>
        <div className="grid md:grid-cols-3 gap-5 items-stretch">
          {offers.map((offer) => (
            <article
              key={offer.name}
              className={`relative flex flex-col rounded-2xl p-6 sm:p-7 ${
                offer.signature
                  ? "signature-frame bg-white"
                  : "soft-card border border-[#d3e3d0] bg-white"
              }`}
            >
              {offer.signature && (
                <span className="absolute -top-3 left-6 inline-flex rounded-full bg-[#3d6b4a] px-3 py-1 text-[0.68rem] font-medium tracking-[0.12em] uppercase text-white">
                  Signature
                </span>
              )}
              <p className="font-display text-4xl text-[#3d6b4a] leading-none mt-1">{offer.price}</p>
              {offer.detail && (
                <p className="text-sm text-[#24352b]/60 mt-2 leading-relaxed">{offer.detail}</p>
              )}
              <h3 className="font-display text-2xl text-[#24352b] mt-4">{offer.name}</h3>
              <p className="mt-3 text-[#24352b]/75 leading-relaxed flex-1">{offer.description}</p>
              {offer.cta && offer.href && (
                <a
                  href={offer.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${offer.signature ? primaryButtonClass : secondaryButtonClass} mt-6 w-full`}
                >
                  {offer.cta}
                </a>
              )}
            </article>
          ))}
        </div>
        <p className="mt-8 rounded-2xl border border-[#d3e3d0] bg-[#f4f7f1] px-5 py-5 sm:px-7 text-[#24352b] leading-relaxed">
          <span className="font-semibold">The 90-Day Freedom Promise: </span>
          If the old habit creeps back within 90 days of your Freedom Intensive, come back for a reinforcement session at no cost.
        </p>
        <div className="mt-8 flex flex-col items-start gap-4">
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <a href={SESSION_URL} target="_blank" rel="noopener noreferrer" className={primaryButtonClass}>
              Book a session
            </a>
            <a href={CONSULTATION_URL} target="_blank" rel="noopener noreferrer" className={secondaryButtonClass}>
              Book a free consultation
            </a>
          </div>
          <p className="text-[#24352b]/75 leading-relaxed">
            Not ready for one-on-one? Join a group hypnosis session for $25.{" "}
            <a href="#contact" className="text-[#3d6b4a] underline underline-offset-4">
              See upcoming dates
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export function AboutIvy() {
  return (
    <section id="about" className="rise py-16 sm:py-24 px-5 bg-blush">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-stretch gap-8 md:flex-row md:items-start md:gap-14">
        <PhotoSpot className="w-full shrink-0 md:w-72" />
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#24352b] leading-tight">
            Hi, I&apos;m Ivy.
          </h2>
          <div className="hairline mt-5 mb-6" />
          <div className="space-y-4 text-[#24352b]/75 text-base md:text-lg leading-relaxed">
            <p>
              I&apos;m a certified hypnotist through the American School of Hypnosis, and an NLP practitioner. I work with people in Nashville and online.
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
          </div>
          <p className="mt-6 text-sm text-[#24352b]/70 leading-relaxed">
            Certified through the American School of Hypnosis
            <br />
            NLP Practitioner
          </p>
        </div>
      </div>
    </section>
  )
}

export function CommonQuestions() {
  return (
    <section id="questions" className="rise py-16 sm:py-24 px-5 bg-cream">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#24352b] leading-tight">
          Common questions
        </h2>
        <div className="hairline mt-5 mb-8" />
        <div className="space-y-8">
          {questions.map((item) => (
            <div key={item.q}>
              <h3 className="font-display text-2xl text-[#24352b]">{item.q}</h3>
              <p className="mt-2 text-[#24352b]/75 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <div className="aspect-video overflow-hidden rounded-2xl border border-[#d3e3d0] bg-[#24352b]">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/UFnhd6vrpMI"
              title="Is Hypnosis Real? A Hypnotist Explains How It Works"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <p className="mt-3 text-sm text-[#24352b]/70 leading-relaxed">
            <a
              href="https://www.youtube.com/watch?v=UFnhd6vrpMI"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3d6b4a] underline underline-offset-4"
            >
              Is Hypnosis Real? A Hypnotist Explains How It Works
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section id="contact" className="rise py-16 sm:py-24 px-5 bg-blush">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#24352b] leading-tight text-balance">
          Ready for something to finally feel different?
        </h2>
        <div className="hairline mx-auto mt-5 mb-6" />
        <p className="text-[#24352b]/75 text-base md:text-lg leading-relaxed">
          A session is a 60-minute hypnosis appointment. A consultation is a free 20-minute call. No pressure.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={SESSION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={primaryButtonClass}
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
        <p className="mt-8 text-sm sm:text-base text-[#24352b]/70 leading-relaxed">
          <a href={`tel:${SITE_PHONE_E164}`} className="text-[#3d6b4a] hover:underline">{SITE_PHONE}</a>
          {" · "}
          <a href={`mailto:${SITE_EMAIL}`} className="text-[#3d6b4a] hover:underline break-all">{SITE_EMAIL}</a>
          {" · Nashville, TN · Online sessions available"}
        </p>
      </div>
    </section>
  )
}
