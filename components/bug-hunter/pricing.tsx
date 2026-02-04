"use client"

import React from "react"
import Image from "next/image"

const Pricing = () => {
  const limeGreen = "#d4ff61"

  const reasons = [
    {
      icon: "👤",
      title: "Customer First, Always!",
      text: "Your satisfaction is our top priority. We're not happy until your home is pest-free.",
    },
    {
      icon: "🛡️",
      title: "Expert Pest Busters",
      text: "We know exactly how to handle any pest situation from ants to rodents.",
    },
    {
      icon: "🍃",
      title: "Eco-Friendly Solutions",
      text: "Safe, eco-friendly treatments that target pests without harming family or pets.",
    },
    {
      icon: "✅",
      title: "99.9% Success Rate",
      text: "Our proven methods deliver results! Trust us to get the job done right.",
    },
    {
      icon: "⏱️",
      title: "Fast & Friendly Service",
      text: "Our team is here to make your experience smooth from start to finish.",
    },
    {
      icon: "📝",
      title: "Customized Plans",
      text: "Tailored pest control solutions specifically designed for your unique needs.",
    },
  ]

  return (
    <section id="pricing" className="py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl py-4 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-center">
          <div className="lg:col-span-4 text-center lg:text-left mb-8 lg:mb-0">
            <span className="inline-block px-4 py-2 rounded-full border bg-gray-50 text-sm font-normal text-gray-800 mb-4">
              ◆ Why Choose Us? ◆
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold"
              style={{ lineHeight: "1.1" }}
            >
              Why we are your <br className="hidden md:block" /> best choice!
            </h2>
          </div>
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reasons.map((reason, idx) => (
                <div key={idx} className="flex items-start gap-3 p-2">
                  <div
                    className="flex items-center justify-center rounded-lg p-2"
                    style={{
                      backgroundColor: "#000",
                      minWidth: "45px",
                      height: "45px",
                      color: limeGreen,
                      fontSize: "1.2rem",
                    }}
                  >
                    {reason.icon}
                  </div>
                  <div>
                    <h5 className="font-bold mb-2" style={{ fontSize: "1.1rem" }}>
                      {reason.title}
                    </h5>
                    <p
                      className="text-gray-500 text-sm mb-0"
                      style={{ lineHeight: "1.5" }}
                    >
                      {reason.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <hr className="my-10 opacity-25 hidden md:block" />

        <div
          className="rounded-[2rem] overflow-hidden relative mt-8 md:mt-12 shadow-lg"
          style={{ height: "clamp(400px, 70vh, 650px)" }}
        >
          <Image
            src="/assets/happy-home.png"
            alt="Life is better without bugs"
            fill
            className="object-cover"
          />
          <div
            className="absolute bottom-0 left-0 w-full p-4 md:p-10 flex justify-end items-end flex-col text-right"
            style={{
              background: "linear-gradient(transparent, rgba(0,0,0,0.6) 90%)",
              paddingTop: "100px",
            }}
          >
            <div
              className="mb-3"
              style={{
                width: "80%",
                maxWidth: "450px",
                height: "1.5px",
                backgroundColor: "rgba(255,255,255,0.8)",
              }}
            ></div>
            <p className="text-white font-medium px-2 text-sm md:text-lg lg:text-xl" style={{ maxWidth: "600px", textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>
              Life is just better without bugs! Fresh air, peaceful nights,{" "}
              <br className="hidden md:block" />
              and no creepy crawlers—because a pest-free home{" "}
              <br className="hidden md:block" />
              is a happy home!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing
