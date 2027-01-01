import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CONSULTATION_URL, SESSION_URL, SITE_NAME, SITE_URL } from "@/lib/site"
import { getSeoPage, getServiceJsonLd, seoPages } from "@/lib/seo"

export const dynamicParams = false

export function generateStaticParams() {
  return seoPages.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const page = getSeoPage(slug)
  if (!page) {
    return { title: SITE_NAME }
  }

  const url = `${SITE_URL}/${page.slug}`
  return {
    title: page.title,
    description: page.description,
    keywords: [...page.keywords],
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      type: "website",
    },
  }
}

export default async function SeoServicePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = getSeoPage(slug)

  if (!page) {
    notFound()
  }

  const jsonLd = getServiceJsonLd(page)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main-content" className="pt-28 sm:pt-32 pb-24 sm:pb-20 px-5 bg-cream">
        <article className="max-w-3xl mx-auto">
          <p className="section-kicker mb-4">
            {SITE_NAME}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#24352b] mb-6 leading-tight text-balance">
            {page.h1}
          </h1>
          <div className="hairline mb-8" />
          <p className="text-[#24352b]/75 text-lg leading-relaxed mb-6">
            {page.intro}
          </p>
          {page.body.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-[#24352b]/75 text-lg leading-relaxed mb-6">
              {paragraph}
            </p>
          ))}
          <p className="text-[#24352b]/75 text-lg leading-relaxed mb-10">
            {page.closing}
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={SESSION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#3d6b4a] text-white hover:bg-[#2c5238] px-8 py-4 rounded-full text-base font-medium w-full sm:w-auto min-h-12"
            >
              Book a session
            </a>
            <a
              href={CONSULTATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-[#24352b]/15 bg-white text-[#24352b] hover:bg-[#f4f7f1] px-8 py-4 rounded-full text-base font-medium w-full sm:w-auto min-h-12"
            >
              Book a free consultation
            </a>
          </div>
          <p className="mt-4 text-sm text-[#24352b]/65 leading-relaxed">
            A session is a 60-minute hypnosis appointment. A consultation is a free 20-minute call.
          </p>
        </article>
      </main>
      <Footer />
    </>
  )
}
