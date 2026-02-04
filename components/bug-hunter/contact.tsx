"use client"

import React from "react"
import Image from "next/image"

const ContactAndFooter = () => {
  const limeGreen = "#d4ff61"

  const socialLinks = [
    { name: "Instagram", icon: "/assets/instagram.png" },
    { name: "Facebook", icon: "/assets/facebook.png" },
    { name: "Twitter", icon: "/assets/twitter.png" },
    { name: "Youtube", icon: "/assets/youtube.png" },
    { name: "Linkedin", icon: "/assets/linkedin.png" },
  ]

  return (
    <div style={{ backgroundColor: "#050a08", color: "white" }}>
      <style jsx>{`
        .hover-lime:hover {
          color: ${limeGreen} !important;
          transition: 0.3s;
        }
        .social-box {
          background: rgba(255, 255, 255, 0.03);
          cursor: pointer;
          transition: 0.3s;
          min-width: 140px;
          justify-content: center;
        }
        .social-box:hover {
          background: rgba(255, 255, 255, 0.1);
          color: white !important;
          transform: translateY(-3px);
          border-color: ${limeGreen} !important;
        }
        .newsletter-box input {
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
        }
      `}</style>

      {/* Contact Section */}
      <section id="contact" className="py-16">
        <div className="container mx-auto px-4 max-w-7xl">
          <div
            className="rounded-[2rem] overflow-hidden shadow-lg relative"
            style={{
              minHeight: "600px",
              backgroundImage: "url(/assets/contact-bg.png)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div
              className="h-full w-full p-6 md:p-12 flex items-center justify-center"
              style={{
                backgroundColor: "rgba(0,0,0,0.65)",
                minHeight: "600px",
              }}
            >
              <div className="w-full" style={{ maxWidth: "550px" }}>
                <div className="text-center text-white mb-8">
                  <h2 className="font-bold text-2xl md:text-3xl mb-3">
                    Get your free estimate today!
                  </h2>
                  <p className="opacity-75 text-sm">
                    Ready to say goodbye to unwanted guests? Fill out the form
                    below for a customized estimate.
                  </p>
                </div>

                <form className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Enter name"
                    className="py-3 px-4 border-0 rounded-lg bg-white text-gray-800"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="py-3 px-4 border-0 rounded-lg bg-white text-gray-800"
                  />
                  <input
                    type="email"
                    placeholder="Enter email"
                    className="py-3 px-4 border-0 rounded-lg bg-white text-gray-800 md:col-span-2"
                  />
                  <select className="py-3 px-4 border-0 rounded-lg bg-white text-gray-500 md:col-span-2">
                    <option>Select service...</option>
                    <option>Cockroach Conquerors</option>
                    <option>Mosquito-Free Zone</option>
                  </select>
                  <textarea
                    rows={4}
                    placeholder="Message"
                    className="border-0 rounded-lg bg-white text-gray-800 p-4 md:col-span-2"
                  ></textarea>
                  <button
                    type="submit"
                    className="w-full py-3 font-bold border-0 shadow-lg mt-2 md:col-span-2"
                    style={{
                      backgroundColor: limeGreen,
                      color: "black",
                      borderRadius: "12px",
                    }}
                  >
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-16 pb-8 mt-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-white/10">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span style={{ color: limeGreen, fontSize: "1.2rem" }}>
                  📍
                </span>
                <span className="text-sm opacity-75">
                  123 Main Street, Cityville, Stateburg, 98765
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span style={{ color: limeGreen, fontSize: "1.2rem" }}>
                  📞
                </span>
                <span className="text-sm opacity-75">(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <span style={{ color: limeGreen, fontSize: "1.2rem" }}>
                  ✉️
                </span>
                <span className="text-sm opacity-75">info@bugbuster.com</span>
              </div>
            </div>

            <div>
              <h6 className="font-bold mb-4" style={{ color: limeGreen }}>
                Menu
              </h6>
              <ul className="list-none flex flex-col gap-2 text-sm opacity-75">
                {[
                  "Home",
                  "About",
                  "Pricing",
                  "Projects",
                  "Gallery",
                  "Blog",
                  "Review",
                  "Contact",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-white no-underline hover-lime"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h6 className="font-bold mb-4" style={{ color: limeGreen }}>
                Services
              </h6>
              <ul className="list-none flex flex-col gap-2 text-sm opacity-75 text-white">
                <li>Cockroach Conquerors</li>
                <li>Mosquito-Free Zone</li>
                <li>Wasp Removal</li>
                <li>Rodent Relocation</li>
                <li>Spider Spotter</li>
                <li>Ant Eviction</li>
              </ul>
            </div>

            <div>
              <h6 className="font-bold mb-4">Newsletter</h6>
              <div className="newsletter-box flex flex-col gap-3">
                <input
                  type="email"
                  placeholder="jane@framer.com"
                  className="bg-gray-900 border-0 text-white py-2 px-3 rounded"
                />
                <button
                  className="border-0 py-2 font-bold rounded"
                  style={{ backgroundColor: limeGreen, color: "black" }}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>

          <div className="py-12">
            <p className="text-center text-sm mb-4 opacity-50">Follow us on:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {socialLinks.map((social) => (
                <div
                  key={social.name}
                  className="social-box px-4 py-3 rounded text-sm text-white/50 border border-white/10 shadow-sm flex items-center gap-2"
                >
                  <Image
                    src={social.icon}
                    alt={social.name}
                    width={20}
                    height={20}
                    className="object-contain"
                  />
                  <span>{social.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 text-center opacity-25 text-sm border-t border-white/10">
            © 2026 BugBusters Pest Control. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default ContactAndFooter
