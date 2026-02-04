"use client"

import React, { useState } from "react"
import Image from "next/image"

const CustomNavbar = () => {
  const [expanded, setExpanded] = useState(false)

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#pricing", label: "Pricing" },
    { href: "#projects", label: "Projects" },
    { href: "#gallery", label: "Gallery" },
    { href: "#blog", label: "Blog" },
    { href: "#reviews", label: "Reviews" },
    { href: "#career", label: "Career" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <nav
      className="sticky top-0 z-50 bg-black py-3"
      style={{ borderBottom: "1px solid #222" }}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center font-bold uppercase">
            <Image
              src="/assets/b.png"
              alt="LOGO"
              width={40}
              height={40}
              className="mr-2"
            />
          </a>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setExpanded(!expanded)}
            aria-label="Toggle navigation"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {expanded ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-white/80 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <span className="text-gray-500 px-2">|</span>
            <a
              href="#tutorial"
              className="px-3 py-2 font-bold"
              style={{ color: "#d4ff61" }}
            >
              Tutorial
            </a>
          </div>
        </div>

        {/* Mobile Nav */}
        {expanded && (
          <div className="lg:hidden mt-4 pb-4">
            <div className="flex flex-col items-center gap-2 text-sm font-medium">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setExpanded(false)}
                  className="px-3 py-2 text-white/80 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#tutorial"
                onClick={() => setExpanded(false)}
                className="px-3 py-2 font-bold"
                style={{ color: "#d4ff61" }}
              >
                Tutorial
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default CustomNavbar
