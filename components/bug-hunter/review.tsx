"use client"

import React from "react"
import Image from "next/image"

const Customer = () => {
  const limeGreen = "#d4ff61"

  const reviews = [
    {
      source: "Facebook Review",
      title: "No More Crawlies!",
      text: "Since moving into the basement, I haven't seen a single bug. Super friendly service, and done in no time. Highly recommend!",
      author: "Sarah M.",
    },
    {
      source: "Google Review",
      title: "Quick and No More Pests!",
      text: "Had an invasion in my kitchen, but after one visit, they vanished overnight! Staff was so helpful and explained everything clearly.",
      author: "James L.",
    },
    {
      source: "Trustpilot Review",
      title: "Uninvited Guests!",
      text: "Battling with spiders for weeks, I finally called these guys, and wow! The service was thorough. My home feels like home again.",
      author: "Chris K.",
    },
    {
      source: "Facebook Review",
      title: "Best Control Around!",
      text: "Found a wasp nest in my backyard. They handled it like pros. Safe for my kids and pets. Would recommend to everyone!",
      author: "Emily R.",
    },
    {
      source: "Google Review",
      title: "Thing of the Past!",
      text: "Finally battling cockroaches in my apartment. These guys were professional, fast, and now my kitchen is bug-free.",
      author: "Alaric B.",
    },
  ]

  const videoTestimonials = [
    {
      img: "/assets/v1.png",
      name: "Lucian H.",
      loc: "Carmel, IN",
      title: "Highly recommend!",
      quote:
        "These guys are amazing! They got rid of our termite problem fast and efficiently...",
    },
    {
      img: "/assets/v2.png",
      name: "Alaric B.",
      loc: "Wilmington, DE",
      title: "You guys are the BEST!",
      quote:
        "I had ants crawling all over my kitchen... I'm so impressed with how quickly they worked...",
    },
  ]

  return (
    <section id="reviews" className="py-16 bg-white">
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .review-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);
        }
        .play-btn-glass {
          width: 60px;
          height: 60px;
          background: rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.4);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        .video-container:hover .play-btn-glass {
          background: rgba(255, 255, 255, 0.4);
          transform: scale(1.1);
        }
      `}</style>

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12 px-2">
          <span className="inline-block px-4 py-2 rounded-full border bg-gray-50 text-sm font-normal text-gray-800 mb-4">
            ◆ Customer Stories ◆
          </span>
          <h2 className="font-bold text-3xl md:text-4xl">
            What our happy customers <br className="hidden md:block" /> are
            buzzing about!
          </h2>
        </div>

        {/* Horizontal Scroll Cards */}
        <div
          className="hide-scrollbar flex overflow-auto pb-4 mb-12"
          style={{
            gap: "24px",
            padding: "10px 5px",
            scrollSnapType: "x mandatory",
            scrollPadding: "20px",
          }}
        >
          {reviews.map((rev, index) => (
            <div
              key={index}
              className="review-card flex-shrink-0 p-6 transition-all"
              style={{
                width: "300px",
                backgroundColor: "#f5f5f0",
                borderRadius: "24px",
                scrollSnapAlign: "start",
              }}
            >
              <small
                className="text-gray-500 mb-3 block font-semibold"
                style={{ fontSize: "0.75rem", letterSpacing: "0.5px" }}
              >
                {rev.source.toUpperCase()}
              </small>
              <h6 className="font-bold mb-3" style={{ fontSize: "1.1rem" }}>
                {rev.title}
              </h6>
              <p
                className="text-sm text-gray-400 mb-4"
                style={{ lineHeight: "1.6" }}
              >
                &quot;{rev.text}&quot;
              </p>
              <footer className="font-bold mt-auto text-gray-800">
                {rev.author}
              </footer>
            </div>
          ))}
        </div>

        {/* Video Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-12 px-1 md:px-0">
          {videoTestimonials.map((video, idx) => (
            <div
              key={idx}
              className="rounded-3xl overflow-hidden h-full flex flex-col md:flex-row shadow-sm bg-gray-50"
            >
              <div
                className="video-container w-full relative"
                style={{ flex: "1", minHeight: "260px" }}
              >
                <Image
                  src={video.img}
                  alt={video.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="play-btn-glass">
                    <div
                      style={{
                        width: 0,
                        height: 0,
                        borderTop: "10px solid transparent",
                        borderLeft: "16px solid white",
                        borderBottom: "10px solid transparent",
                        marginLeft: "4px",
                      }}
                    ></div>
                  </div>
                </div>
              </div>
              <div
                className="p-6 flex flex-col justify-center"
                style={{ flex: "1.2" }}
              >
                <h6 className="font-bold mb-2">{video.title}</h6>
                <p className="text-sm text-gray-400 mb-3 italic">
                  &quot;{video.quote}&quot;
                </p>
                <div className="mt-2">
                  <span className="font-bold block">{video.name}</span>
                  <small className="text-gray-500">{video.loc}</small>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Footer Bar */}
        <div
          className="rounded-3xl md:rounded-full p-4 flex flex-col md:flex-row justify-between items-center gap-3 shadow-sm border"
          style={{ backgroundColor: limeGreen }}
        >
          <div className="flex items-center">
            <div className="flex mr-3">
              {["/assets/a1.png", "/assets/a2.png", "/assets/a3.png", "/assets/a4.png"].map(
                (src, i) => (
                  <Image
                    key={i}
                    src={src}
                    alt={`user ${i + 1}`}
                    width={40}
                    height={40}
                    className="rounded-full border-2 border-white object-cover"
                    style={{ marginLeft: i > 0 ? "-15px" : "0" }}
                  />
                )
              )}
            </div>
            <span className="font-bold text-sm">
              300+ happy clients shared stories
            </span>
          </div>
          <a
            href="#all-stories"
            className="flex items-center px-6 py-2 bg-black text-white rounded-full font-bold shadow-sm no-underline"
          >
            Read All Stories <span className="ml-2">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Customer
