const CONSULTATION_URL = "https://calendly.com/awakenedwaywellness-info/30min"
const SESSION_URL = "https://calendly.com/awakenedwaywellness-info/30min"

const offers = [
  {
    name: "Free Consultation",
    price: "Free",
    detail: null,
    description: "A 15–20 minute call to talk about your goal and see if hypnosis is right for you. No pressure.",
    cta: "Book Your Free Consultation",
    href: CONSULTATION_URL,
    popular: false,
  },
  {
    name: "Single Session",
    price: "$100 / 60 min",
    detail: null,
    description: "One personalized hypnosis session focused on your goal.",
    cta: "Book a Session",
    href: SESSION_URL,
    popular: false,
  },
  {
    name: "3-Week Program",
    price: "$250",
    detail: null,
    description: "Two hypnosis sessions plus a follow-up, spread over three weeks for lasting change.",
    cta: "Start Your Program",
    href: SESSION_URL,
    popular: true,
  },
  {
    name: "Premium Transformation",
    price: "$550",
    detail: "or 3 payments of $185",
    description: "Four hypnosis sessions, a custom hypnosis recording with music made just for you, 30 days of message support between sessions, and a free reinforcement session.",
    cta: "Book a Free Consultation First",
    href: CONSULTATION_URL,
    popular: false,
  },
  {
    name: "Group Hypnosis & Guided Meditation",
    price: "$25 per person",
    detail: "open sessions · Private groups: rates based on size",
    description: "Relax, reset, and experience hypnosis in a welcoming group. Perfect for first-timers, friends, workplaces, and studios. In person in Nashville, TN, or online, 45–60 minutes.",
    cta: "Book a Group Session",
    href: CONSULTATION_URL,
    popular: false,
  },
]

const focusTags = [
  "Quit Smoking",
  "Social Confidence",
  "Stress Relief",
  "Better Sleep",
  "Motivation & Goals",
  "Healthy Habits",
]

export function Packages() {
  return (
    <section id="packages" className="py-16 sm:py-24 px-5 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="section-kicker">Investment</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#3c2a2c] mt-3 leading-tight">
            Packages & pricing
          </h2>
          <div className="hairline mt-5" />
        </div>

        <p className="mb-8 sm:mb-10 max-w-2xl text-sm sm:text-base leading-relaxed text-[#734044] bg-[#f7ebe8] border border-[#ead5d1] rounded-2xl px-4 sm:px-5 py-3">
          Founding client bonus: My first 10 clients get a free custom hypnosis recording.
        </p>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {offers.map((offer) => (
            <article
              key={offer.name}
              className={`relative flex flex-col rounded-2xl p-6 sm:p-7 bg-white ${
                offer.popular
                  ? "border-2 border-[#8f5356] shadow-md shadow-[#8f5356]/10"
                  : "border border-[#ead5d1]"
              }`}
            >
              {offer.popular && (
                <span className="absolute -top-3 left-6 inline-flex rounded-full bg-[#8f5356] px-3 py-1 text-[0.68rem] font-medium tracking-[0.12em] uppercase text-white">
                  Most Popular
                </span>
              )}
              <p className={`font-display text-[#8f5356] leading-tight mt-1 ${offer.price.length > 8 ? "text-2xl sm:text-3xl" : "text-3xl"}`}>{offer.price}</p>
              {offer.detail && (
                <p className="text-sm text-[#3c2a2c]/50 mt-1">{offer.detail}</p>
              )}
              <h3 className="font-display text-2xl text-[#3c2a2c] mt-3 mb-3">{offer.name}</h3>
              <p className="text-[#3c2a2c]/70 text-[0.95rem] leading-relaxed flex-1 mb-6">
                {offer.description}
              </p>
              <a
                href={offer.href}
                {...(offer.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={`inline-flex min-h-11 items-center justify-center rounded-full text-sm font-medium transition-colors px-4 text-center ${
                  offer.popular
                    ? "bg-[#8f5356] text-white hover:bg-[#734044]"
                    : "border border-[#8f5356]/25 text-[#8f5356] hover:bg-[#8f5356] hover:text-white"
                }`}
              >
                {offer.cta}
              </a>
            </article>
          ))}
        </div>

        <div className="mt-14 sm:mt-16">
          <h3 className="font-display text-2xl sm:text-3xl text-[#3c2a2c] mb-5">
            Choose Your Focus
          </h3>
          <ul className="flex flex-wrap gap-2">
            {focusTags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-[#ead5d1] bg-white px-4 py-2 text-sm text-[#3c2a2c]/75"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 sm:mt-10 rounded-2xl border border-[#ead5d1] bg-[#fbf5f3] px-5 py-5 sm:px-7 sm:py-6">
          <p className="text-sm sm:text-base text-[#3c2a2c]/70 leading-relaxed">
            <span className="font-semibold text-[#3c2a2c]">My promise: </span>
            If you smoke again within 30 days of your program, your reinforcement session is free. And if your first session doesn&apos;t feel worth it, tell me and I&apos;ll refund it.
          </p>
        </div>
      </div>
    </section>
  )
}
