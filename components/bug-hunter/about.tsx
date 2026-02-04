"use client"

import React from "react"
import Image from "next/image"

const About = () => {
  const stats = [
    { icon: "🛡️", value: "1,500+", label: "Homes Protected" },
    { icon: "🏅", value: "15+", label: "Years of Expertise" },
    { icon: "🕷️", value: "25M+", label: "Bugs Busted" },
    { icon: "👌", value: "99.9%", label: "Success Rate" },
  ]

  return (
    <section id="about" className="py-16 bg-white">
      <style jsx>{`
        @keyframes shakeEffect {
          0% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-5px) rotate(-1deg);
          }
          50% {
            transform: translateX(5px) rotate(1deg);
          }
          75% {
            transform: translateX(-5px) rotate(-1deg);
          }
          100% {
            transform: translateX(0);
          }
        }
        .stat-badge:hover {
          animation: shakeEffect 0.4s ease-in-out;
          border-color: #d4ff61 !important;
          box-shadow: 0 4px 15px rgba(212, 255, 97, 0.2);
        }
      `}</style>

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-8">
          <span className="inline-block px-4 py-2 rounded-full border bg-gray-50 text-sm font-normal text-gray-800 mb-4">
            • About Us •
          </span>
          <h2
            className="text-2xl md:text-3xl text-gray-800"
            style={{ lineHeight: "1.3" }}
          >
            <span className="font-bold">Bug Hunters</span>{" "}
            <span className="text-gray-500">
              is your partners in creating a
            </span>{" "}
            <span className="font-bold">
              safe, comfortable, and pest-free space!
            </span>{" "}
            <span className="text-gray-500">With over </span>
            <span className="font-bold">15 years of experience</span>,{" "}
            <span className="text-gray-500">
              we&apos;ve perfected the art of protecting homes and businesses from
              unwelcome critters.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-sm">
            <Image
              src="/assets/about-image.png"
              alt="About Bug Hunters"
              fill
              className="object-cover"
            />
          </div>

          <div className="lg:pl-8">
            <p className="text-gray-500 mb-4" style={{ lineHeight: "1.6" }}>
              We&apos;ve mastered the art of evicting unwanted critters using safe,
              eco-friendly methods that protect your family and the planet.
            </p>
            <p className="text-gray-500 mb-8">
              Ready to{" "}
              <span className="text-gray-800 font-bold">
                take back your home?
              </span>{" "}
              We&apos;re here to help, with fast, reliable service and a smile!
            </p>

            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="stat-badge flex items-center p-3 border rounded-full bg-gray-50 shadow-sm cursor-pointer transition-all"
                >
                  <span className="mr-2 ml-2">{stat.icon}</span>
                  <span className="text-sm">
                    <span className="font-bold">{stat.value}</span>{" "}
                    <span className="text-gray-500">{stat.label}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
