"use client"

import { useEffect, useState } from "react"
import { SITE_PHONE, SITE_PHONE_E164 } from "@/lib/site"

export function MobileCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 720)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  if (!visible) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-[#ead5d1] bg-[#fbf5f3]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-2 gap-2 p-2">
        <a
          href={`tel:${SITE_PHONE_E164}`}
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#3c2a2c]/15 bg-white px-3 text-sm font-medium text-[#3c2a2c] active:scale-[0.98]"
        >
          Call {SITE_PHONE}
        </a>
        <a
          href="https://calendly.com/awakenedwaywellness-info/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#8f5356] px-3 text-sm font-medium text-white active:scale-[0.98] text-center"
        >
          Book your free consultation
        </a>
      </div>
    </div>
  )
}
