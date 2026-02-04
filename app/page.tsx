"use client"

import CustomNavbar from "@/components/bug-hunter/navbar"
import Hero from "@/components/bug-hunter/hero"
import About from "@/components/bug-hunter/about"
import Services from "@/components/bug-hunter/services"
import Pricing from "@/components/bug-hunter/pricing"
import Projects from "@/components/bug-hunter/projects"
import Gallery from "@/components/bug-hunter/gallery"
import Blog from "@/components/bug-hunter/blog"
import Customer from "@/components/bug-hunter/review"
import Career from "@/components/bug-hunter/career"
import ContactAndFooter from "@/components/bug-hunter/contact"
import Tutorial from "@/components/bug-hunter/tutorial"

export default function Home() {
  return (
    <div style={{ backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      <CustomNavbar />
      <Hero />
      <About />
      <Services />
      <Pricing />
      <Projects />
      <Gallery />
      <Blog />
      <Customer />
      <Career />
      <ContactAndFooter />
      <Tutorial />
    </div>
  )
}
