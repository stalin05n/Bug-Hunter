"use client"

import React from "react"
import Image from "next/image"

const Services = () => {
  const limeGreen = "#d4ff61"

  const serviceList = [
    {
      title: "Cockroach Conquerors",
      text: "Roaches are tough, but we're tougher! Our team eliminates these sneaky pests, leaving your home clean and critter-free.",
      img: "/assets/s1.png",
    },
    {
      title: "Mosquito-Free Zone",
      text: "Stop scratching and start relaxing! Our mosquito control service keeps your yard bite-free, so you can enjoy your outdoor space all season long.",
      img: "/assets/s2.png",
    },
    {
      title: "Wasp Removal",
      text: "Our professional wasp nest removal service focuses on safely and effectively eliminating these nests while prioritizing the well-being of your family and pets.",
      img: "/assets/s3.png",
      active: true,
    },
    {
      title: "Rodent Relocation",
      text: "Mice or rats sneaking around? Not for long! We safely and humanely relocate rodents, keeping your home safe and sound.",
      img: "/assets/s4.png",
    },
    {
      title: "Spider Spotter",
      text: "Don't let spiders spin their webs in your home! Our spider patrol ensures every nook and cranny is spider-free.",
      img: "/assets/s5.png",
    },
    {
      title: "Ant Eviction",
      text: "Tired of ants marching through your home? Our team specializes in evicting these tiny invaders, so you can reclaim your space.",
      img: "/assets/s6.png",
    },
  ]

  return (
    <section
      id="services"
      className="py-16"
      style={{ backgroundColor: "#050a08", color: "white" }}
    >
      <style jsx>{`
        .service-card {
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
        }
        @media (min-width: 1024px) {
          .service-card:hover {
            transform: translateY(-10px);
            background-color: #121a15 !important;
            border-color: ${limeGreen} !important;
            box-shadow: 0 10px 25px rgba(212, 255, 97, 0.15) !important;
          }
          .service-card:hover .card-img {
            transform: scale(1.08);
          }
        }
        .card-img {
          transition: transform 0.6s ease;
        }
        .know-more-link {
          transition: all 0.3s ease;
          color: #6c757d;
        }
        .service-card:hover .know-more-link {
          color: ${limeGreen} !important;
          padding-left: 5px;
        }
      `}</style>

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12 px-3">
          <span
            className="inline-block px-4 py-2 rounded-full border border-gray-600 text-sm font-normal mb-4"
            style={{ color: limeGreen }}
          >
            ◆ Our Services ◆
          </span>
          <h2 className="font-bold mb-4 text-3xl md:text-4xl">
            Pest problem? <br className="block sm:hidden" /> We&apos;ve got your
            back!
          </h2>
          <p
            className="text-gray-400 mx-auto text-sm"
            style={{ maxWidth: "600px" }}
          >
            We tackle all kinds of pests with a smile! Whether they&apos;re creeping,
            crawling, or flying, our expert team will show them the door.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 px-2">
          {serviceList.map((service, index) => (
            <div
              key={index}
              className="service-card h-full rounded-3xl overflow-hidden"
              style={{
                backgroundColor: "#0d1310",
                color: "white",
                border: service.active
                  ? "2px solid #007bff"
                  : "1px solid #1a221e",
              }}
            >
              <div className="flex flex-col-reverse md:flex-row h-full items-center">
                <div className="p-6 flex flex-col justify-center md:w-7/12">
                  <h5 className="font-bold mb-2 text-center md:text-left">
                    {service.title}
                  </h5>
                  <p
                    className="text-gray-400 text-sm mb-3 text-center md:text-left"
                    style={{ lineHeight: "1.5" }}
                  >
                    {service.text}
                  </p>
                  <div className="text-center md:text-left">
                    <a
                      href="#contact"
                      className="text-sm font-bold know-more-link no-underline"
                    >
                      <span className="mr-2">→</span> Know More
                    </a>
                  </div>
                </div>

                <div className="p-3 md:w-5/12">
                  <div
                    className="overflow-hidden rounded-xl shadow-sm"
                    style={{ height: "220px" }}
                  >
                    <Image
                      src={service.img}
                      alt={service.title}
                      width={300}
                      height={220}
                      className="card-img h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            className="font-semibold px-10 py-3 rounded-lg shadow-sm transition-all hover:opacity-90 hover:scale-[1.02]"
            style={{
              backgroundColor: limeGreen,
              color: "black",
              border: "none",
            }}
          >
            See Pricing
          </button>
        </div>
      </div>
    </section>
  )
}

export default Services
