import { SITE_EMAIL, SITE_LEGAL_NAME, SITE_NAME, SITE_PHONE_E164, SITE_URL, AREAS_SERVED, OG_IMAGE, SOCIAL } from "@/lib/site"

export const seoPages = [
  {
    slug: "hypnosis",
    title: "Hypnosis in Nashville, TN",
    description:
      "Certified hypnosis with 5D Unleashed in Nashville, TN and online. Sessions support stress relief, better sleep, habit change, confidence, and awakening your higher self.",
    h1: "Hypnosis to Awaken Your Higher Self",
    intro:
      "As a certified hypnosis practitioner, I guide clients into a deeply relaxed, focused state where the subconscious mind can reframe limiting beliefs and support lasting change.",
    body: [
      "Hypnosis may help with stress, sleep, and chronic pain (alongside your doctor). Sessions can also support habit change such as smoking, and help with confidence and motivation. It is also a powerful way to reconnect with the part of you that already knows who you are becoming.",
      "Private sessions are offered in Nashville and virtually worldwide.",
    ],
    keywords: [
      "hypnosis Nashville TN",
      "hypnotherapy Middle Tennessee",
      "hypnosis for stress Nashville",
      "quit smoking hypnosis Tennessee",
      "higher self hypnosis",
    ],
  },
  {
    slug: "group-guided-meditation",
    title: "Group Hypnosis & Guided Meditation in Nashville, TN",
    description:
      "Relax, reset, and experience hypnosis in a welcoming group setting. Perfect for first-timers, friends, workplaces, and studios. Sessions focus on stress relief, better sleep, confidence, or motivation. Available in person in Nashville or virtually, 45–60 minutes.",
    h1: "Group Hypnosis & Guided Meditation",
    intro:
      "Relax, reset, and experience hypnosis in a welcoming group setting. Perfect for first-timers, friends, workplaces, and studios. Sessions focus on stress relief, better sleep, confidence, or motivation. Available in person in Nashville or virtually, 45–60 minutes.",
    body: [
      "Rates are based on group size and session length. Groups are welcome in Nashville in person, and virtual sessions are available worldwide.",
    ],
    keywords: [
      "group guided meditation Nashville TN",
      "guided meditation Middle Tennessee",
      "meditation class Nashville",
    ],
  },
] as const

export type SeoPage = (typeof seoPages)[number]

export function getSeoPage(slug: string) {
  return seoPages.find((page) => page.slug === slug)
}

export function getServiceJsonLd(page: SeoPage) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    description: page.description,
    url: `${SITE_URL}/${page.slug}`,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}#business`,
      name: SITE_NAME,
    },
    areaServed: AREAS_SERVED.map((name) => ({
      "@type": "Place",
      name,
    })),
  }
}

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HealthAndBeautyBusiness"],
    "@id": `${SITE_URL}#business`,
    name: SITE_NAME,
    legalName: SITE_LEGAL_NAME,
    alternateName: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}${OG_IMAGE}`,
    telephone: SITE_PHONE_E164,
    email: SITE_EMAIL,
    description:
      "Hypnosis and group guided meditations to awaken your higher self. Based in Nashville, TN with virtual sessions worldwide.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nashville",
      addressRegion: "TN",
      addressCountry: "US",
    },
    areaServed: AREAS_SERVED.map((name) => ({
      "@type": "Place",
      name,
    })),
    founder: {
      "@type": "Person",
      name: "Ivy",
      jobTitle: "Certified Hypnosis Practitioner",
      image: `${SITE_URL}/images/ivy-headshot.png`,
    },
    knowsAbout: [
      "Hypnosis",
      "Group hypnosis and guided meditation",
      "Higher self work",
      "Stress relief",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Wellness Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Hypnosis" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Group Hypnosis & Guided Meditation" } },
      ],
    },
    sameAs: [SOCIAL.instagram, SOCIAL.tiktok, SOCIAL.youtube],
  }
}
