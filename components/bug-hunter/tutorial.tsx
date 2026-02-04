"use client"

import React, { useState } from "react"

const Tutorial = () => {
  const bgSoft = "#f5f5f0"

  const faqData = [
    {
      id: "0",
      q: "How do I know if I need pest control?",
      a: "If you've spotted creepy crawlies like ants, cockroaches, or rodents, or you've noticed droppings, nests, or strange noises in the walls, it's time to call us! Even if you're not sure, it's better to be safe than sorry—pests don't wait!",
    },
    {
      id: "1",
      q: "Is your pest control safe for pets and kids?",
      a: "Yes, we prioritize safety. We use hospital-grade, eco-friendly products that are safe for children and pets once the treatment has dried.",
    },
    {
      id: "2",
      q: "How long does a treatment take?",
      a: "A standard residential treatment usually takes between 45 to 90 minutes. For larger properties or specialized services like termite control, it might take a bit longer.",
    },
    {
      id: "3",
      q: "Can I customize the dashboard to focus on specific metrics?",
      a: "Our client portal allows you to track specific pest activity, view past service reports, and manage upcoming maintenance schedules tailored to your home's needs.",
    },
    {
      id: "4",
      q: "Will I need more than one treatment?",
      a: "While some issues are solved in one visit, many pests require a follow-up or a maintenance plan to ensure they don't return.",
    },
    {
      id: "5",
      q: "Do you offer preventative services?",
      a: "Absolutely! We offer monthly and quarterly protection plans that create a shield around your home, stopping pests before they ever get inside.",
    },
    {
      id: "6",
      q: "What types of pests do you handle?",
      a: "We handle a wide variety including cockroaches, ants, spiders, rodents, wasps, mosquitoes, and termites. If it crawls or flies, we can manage it!",
    },
  ]

  const [openItem, setOpenItem] = useState<string>("0")

  return (
    <section
      id="tutorial"
      className="py-16"
      style={{ backgroundColor: bgSoft, minHeight: "100vh" }}
    >
      <div className="container mx-auto px-4 max-w-7xl py-4 md:py-10">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full border bg-white text-sm font-normal text-gray-800 shadow-sm mb-4">
            ◆ Frequently Asked Questions ◆
          </span>
          <h2
            className="font-bold text-3xl md:text-4xl mb-4"
            style={{ color: "#1a1a1a", letterSpacing: "-1px" }}
          >
            Wondering about something?
            <br /> Let&apos;s clear things up!
          </h2>
          <p
            className="text-gray-500 mx-auto px-3"
            style={{ maxWidth: "600px" }}
          >
            We&apos;ve gathered all the important info right here. Explore our FAQs
            and find the answers you need.
          </p>
        </div>

        <div className="mx-auto" style={{ maxWidth: "850px" }}>
          {faqData.map((item) => (
            <div
              key={item.id}
              className="mb-3 shadow-sm rounded-3xl overflow-hidden bg-white"
            >
              <button
                className="w-full p-6 text-left font-bold flex justify-between items-center bg-white hover:bg-gray-50 transition-colors"
                style={{ color: "#1a1a1a", fontSize: "1.05rem" }}
                onClick={() => setOpenItem(openItem === item.id ? "" : item.id)}
              >
                <span>{item.q}</span>
                <span
                  className="text-xl ml-4 transition-transform"
                  style={{
                    transform:
                      openItem === item.id ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                >
                  ▼
                </span>
              </button>
              {openItem === item.id && (
                <div
                  className="px-6 pb-6 text-gray-500 bg-white"
                  style={{ lineHeight: "1.8" }}
                >
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Tutorial
