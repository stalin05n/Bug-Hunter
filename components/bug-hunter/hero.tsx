"use client"

import React, { useState } from "react"
import Image from "next/image"

const Hero = () => {
  const limeGreen = "#d4ff61"
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="bg-[#0a0a0a] text-white py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-8">
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
              style={{ lineHeight: "1.1", letterSpacing: "-1px" }}
            >
              Taking care of pests so you <br className="hidden md:block" />
              can <span style={{ color: limeGreen }}>relax</span> and{" "}
              <span style={{ color: limeGreen }}>breathe</span> easy.
            </h1>
          </div>

          <div className="lg:col-span-4 pt-2">
            <p
              className="text-gray-400 mb-4 text-sm"
              style={{ maxWidth: "400px", lineHeight: "1.5" }}
            >
              Unwanted guests? Not anymore! Our expert team is here to make sure
              your home is pest-free, stress-free, and 100% comfortable.
            </p>

            <button
              style={{
                backgroundColor: limeGreen,
                color: "black",
                border: "none",
                fontWeight: "bold",
                padding: "12px 48px",
                borderRadius: "8px",
                transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                boxShadow: isHovered
                  ? "0 10px 20px rgba(212, 255, 97, 0.3)"
                  : "0 4px 6px rgba(0, 0, 0, 0.1)",
                transform: isHovered
                  ? "translateY(-5px) scale(1.05)"
                  : "translateY(0) scale(1)",
                cursor: "pointer",
              }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              Get Started
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-8">
            <div className="relative overflow-hidden rounded-3xl shadow-lg h-full min-h-[550px]">
              <Image
                src="/assets/h1.png"
                alt="Pest Control Service"
                fill
                className="object-cover"
              />
              <div
                className="absolute bottom-0 left-0 m-4 p-4 rounded-3xl hidden sm:block"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  maxWidth: "450px",
                }}
              >
                <div className="flex items-start text-left">
                  <div
                    className="bg-black rounded p-2 mr-3"
                    style={{ border: `1px solid ${limeGreen}` }}
                  >
                    <span role="img" aria-label="bug">🐞</span>
                  </div>
                  <div>
                    <h6 className="font-bold mb-1 text-white">
                      Bug Hunters, At Your Service!
                    </h6>
                    <p
                      className="text-sm mb-0 text-white/50"
                      style={{ fontSize: "0.85rem" }}
                    >
                      We don&apos;t just get rid of pests—we kick them out with style!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="md:col-span-4">
            <div className="relative rounded-3xl shadow-lg overflow-hidden h-full min-h-[550px]">
              <Image
                src="/assets/h2.png"
                alt="Pest Control Team"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
