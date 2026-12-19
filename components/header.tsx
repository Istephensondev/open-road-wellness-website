"use client"

import { useState, useEffect } from "react"
import { SITE_NAME } from "@/lib/site"
import { LogoMark } from "@/components/logo-mark"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [showBook, setShowBook] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const onHome = window.location.pathname === "/"
      setIsScrolled(window.scrollY > 50)
      setShowBook(!onHome || window.scrollY > 720)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isMenuOpen])

  const navItems = [
    { label: "About", id: "about" },
    { label: "Hypnosis", id: "freedom" },
  ]

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false)
    if (window.location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
      return
    }
    window.location.href = `/#${id}`
  }

  return (
    <>
      {isMenuOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-[#3c2a2c]/30 md:hidden"
          aria-label="Close menu"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
      <header
        className={`fixed top-[max(0.75rem,env(safe-area-inset-top))] left-3 right-3 sm:top-4 sm:left-4 sm:right-4 z-50 max-w-5xl mx-auto rounded-full border border-[#e7d5d0]/80 bg-[#fbf5f3]/85 backdrop-blur-md transition-[box-shadow,padding] duration-300 ${
          isScrolled
            ? "shadow-md shadow-[#3c2a2c]/10 py-1.5 px-3 sm:px-4"
            : "shadow-sm shadow-[#3c2a2c]/6 py-2 px-3 sm:px-5"
        }`}
      >
        <nav aria-label="Main navigation">
          <div className="flex items-center justify-between">
            <a
              href="/"
              className="flex items-center gap-2.5 min-w-0 text-[#3c2a2c] hover:opacity-80 transition-opacity"
              onClick={(e) => {
                if (window.location.pathname === "/") {
                  e.preventDefault()
                  window.scrollTo({ top: 0, behavior: "smooth" })
                }
              }}
            >
              <LogoMark className="h-9 w-9 sm:h-10 sm:w-10 shrink-0" />
              <span className="font-display brand-wordmark text-base sm:text-lg md:text-xl leading-none truncate">
                {SITE_NAME}
              </span>
            </a>

            <ul className="hidden md:flex items-center gap-0.5" role="list">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-sm font-sans font-medium px-4 py-2 rounded-full text-[#3c2a2c]/70 hover:text-[#3c2a2c] hover:bg-[#3c2a2c]/5 transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              {showBook && (
                <li className="ml-2">
                  <a
                    href="https://calendly.com/awakenedwaywellness-info/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-[#8f5356] text-white hover:bg-[#734044] font-sans font-medium rounded-full px-5 py-2 text-sm"
                  >
                    Book your free consultation
                  </a>
                </li>
              )}
            </ul>

            <button
              className="md:hidden min-h-11 min-w-11 p-2 rounded-full text-[#3c2a2c] hover:bg-[#3c2a2c]/5 transition-colors inline-flex items-center justify-center"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed left-3 right-3 z-50 md:hidden rounded-2xl border border-[#e7d5d0] bg-[#fbf5f3] shadow-xl p-3 animate-scale-in"
          style={{ top: "calc(max(0.75rem, env(safe-area-inset-top)) + 4.25rem)" }}
        >
          <ul className="flex flex-col gap-1" role="list">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left py-3.5 px-4 min-h-12 rounded-xl transition-colors font-sans text-[#3c2a2c]/80 hover:text-[#3c2a2c] hover:bg-[#3c2a2c]/5"
                >
                  {item.label}
                </button>
              </li>
            ))}
            {showBook && (
              <li className="pt-1">
                <a
                  href="https://calendly.com/awakenedwaywellness-info/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center bg-[#8f5356] text-white hover:bg-[#734044] font-sans font-medium rounded-full min-h-12"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Book your free consultation
                </a>
              </li>
            )}
          </ul>
        </div>
      )}
    </>
  )
}
