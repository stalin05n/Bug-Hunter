"use client"

import React from "react"
import Image from "next/image"

const Gallery = () => {
  const limeGreen = "#d4ff61"

  const galleryImages = [
    { id: 1, src: "/assets/g1.png", alt: "Outdoor pest spraying" },
    { id: 2, src: "/assets/g2.png", alt: "Kitchen inspection" },
    { id: 3, src: "/assets/g3.png", alt: "Professional at work" },
    { id: 4, src: "/assets/g4.png", alt: "Close up spraying" },
  ]

  return (
    <section
      id="gallery"
      className="py-16"
      style={{ backgroundColor: "#050a08", color: "white" }}
    >
      <style jsx>{`
        .gallery-card:hover img {
          transform: scale(1.1);
        }
        .gallery-card:hover .gallery-overlay {
          opacity: 1 !important;
        }
      `}</style>

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <span
            className="inline-block px-4 py-2 rounded-full border border-gray-600 text-sm font-normal mb-4"
            style={{ color: limeGreen }}
          >
            ✦ Project Gallery ✦
          </span>
          <h2 className="font-bold mb-4 text-3xl md:text-4xl">
            Pest-free in action!
          </h2>
          <p
            className="text-gray-400 mx-auto"
            style={{ maxWidth: "600px" }}
          >
            Snapshots of our team tackling pests and protecting homes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((item) => (
            <div
              key={item.id}
              className="gallery-card rounded-3xl overflow-hidden relative shadow-lg h-[400px] md:h-[400px]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500"
              />
              <div
                className="gallery-overlay absolute top-0 left-0 w-full h-full flex items-center justify-center transition-opacity duration-300"
                style={{
                  backgroundColor: "rgba(212, 255, 97, 0.2)",
                  opacity: 0,
                }}
              >
                <span className="font-bold text-gray-800 bg-white px-4 py-2 rounded-full shadow">
                  View Gallery
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
