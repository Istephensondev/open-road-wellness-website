import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { AboutIvy, CommonQuestions, FinalCta, FreedomIntensive, HowItWorks, Willpower } from "@/components/homepage"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
  },
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <Willpower />
        <HowItWorks />
        <FreedomIntensive />
        <AboutIvy />
        <CommonQuestions />
        <FinalCta />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}
