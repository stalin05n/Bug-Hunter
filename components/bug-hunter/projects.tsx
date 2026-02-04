"use client"

import React from "react"
import Image from "next/image"

const Projects = () => {
  const limeGreen = "#d4ff61"

  const points = [
    "We don't just treat the problem—we stay ahead of it! Our proactive monitoring service tracks pest activity before it becomes a major issue.",
    "Our treatments are tough on pests but gentle on your loved ones. We use non-toxic, eco-friendly products that are safe for children and pets.",
    "If you're not happy, we're not happy. We offer a full satisfaction guarantee—if pests return, so do we, free of charge!",
  ]

  return (
    <section
      id="projects"
      className="py-16"
      style={{ backgroundColor: "#050a08", color: "white" }}
    >
      <style jsx>{`
        .video-wrapper:hover img {
          transform: scale(1.05);
          transition: transform 1s ease;
        }
        .play-button-circle:hover {
          transform: scale(1.1);
          background-color: rgba(255, 255, 255, 0.25) !important;
          transition: 0.3s ease;
        }
        .btn-cta:hover {
          background-color: #f0e9e9 !important;
          transform: translateY(-3px);
          transition: all 0.3s ease;
        }
      `}</style>

      <div className="container mx-auto px-4 max-w-7xl py-4 md:py-10">
        <div className="mb-12 text-center md:text-left">
          <h2
            className="font-bold mb-4"
            style={{
              fontSize: "clamp(1.5rem, 4.5vw, 2.8rem)",
              lineHeight: "1.2",
            }}
          >
            Your local pest control experts with{" "}
            <br className="hidden lg:block" />
            a mission to make every home and <br className="hidden lg:block" />
            business pest-free!
          </h2>
          <p className="text-xl font-normal opacity-75 mb-0">
            We&apos;re problem solvers! We&apos;ve spent over a decade perfecting our
            craft
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div
              className="video-wrapper rounded-3xl overflow-hidden relative shadow-lg"
              style={{
                height: "clamp(280px, 50vh, 480px)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <Image
                src="/assets/expert-video-bg.png"
                alt="Pest Control Expert Video"
                fill
                className="object-cover transition-transform duration-500"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div
                  className="play-button-circle flex items-center justify-center rounded-full cursor-pointer"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.15)",
                    backdropFilter: "blur(8px)",
                    width: "85px",
                    height: "85px",
                  }}
                >
                  <div
                    style={{
                      width: 0,
                      height: 0,
                      borderTop: "15px solid transparent",
                      borderBottom: "15px solid transparent",
                      borderLeft: "25px solid white",
                      marginLeft: "8px",
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:pl-4 mt-4 lg:mt-0">
              <ul className="list-none mb-8">
                {points.map((text, i) => (
                  <li key={i} className="mb-4 flex items-start gap-3">
                    <div
                      style={{
                        color: limeGreen,
                        fontSize: "1.4rem",
                        marginTop: "-4px",
                      }}
                    >
                      ●
                    </div>
                    <p
                      className="text-white/50 text-sm mb-0"
                      style={{ lineHeight: "1.8", fontSize: "0.95rem" }}
                    >
                      {text}
                    </p>
                  </li>
                ))}
              </ul>

              <button
                className="btn-cta w-full md:w-auto font-bold px-10 py-3 border-0 shadow-lg"
                style={{
                  backgroundColor: limeGreen,
                  color: "black",
                  borderRadius: "12px",
                }}
              >
                Request For Custom Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
