"use client"

import React from "react"

const Career = () => {
  const limeGreen = "#d4ff61"

  const steps = [
    {
      id: 1,
      icon: "📋",
      title: "Pest Control Technician",
      text: "We are looking for a dedicated technician to join our field team. No prior experience needed—we provide full training, equipment, and a company vehicle.",
    },
    {
      id: 2,
      icon: "📋",
      title: "Customer Support Specialist",
      text: "Help our customers live bug-free! You will handle inquiries, scheduling, and provide basic pest prevention advice over the phone. Remote options available.",
    },
    {
      id: 3,
      icon: "😊",
      title: "Sales Representative",
      text: "Join our growing sales team. Great communication skills and a passion for helping people are all you need. We offer competitive commission structures.",
    },
  ]

  return (
    <section id="career" className="py-16 bg-white overflow-hidden">
      <style jsx>{`
        .step-label {
          transition: all 0.3s ease;
          cursor: default;
        }
        .step-row:hover .step-label {
          transform: scale(1.1) rotate(-3deg);
          box-shadow: 0 10px 20px rgba(212, 255, 97, 0.3) !important;
        }
        .how-card {
          transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: 1px solid transparent;
        }
        .step-row:hover .how-card {
          transform: translateX(15px);
          background-color: #121a15 !important;
          border-color: ${limeGreen} !important;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2) !important;
        }
        @media (max-width: 768px) {
          .step-row:hover .how-card {
            transform: translateX(5px);
          }
        }
        .step-row:hover .step-title {
          color: ${limeGreen} !important;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-step {
          animation: fadeInUp 0.8s ease forwards;
          opacity: 0;
        }
        .step-1 {
          animation-delay: 0.2s;
        }
        .step-2 {
          animation-delay: 0.4s;
        }
        .step-3 {
          animation-delay: 0.6s;
        }
        .explore-btn {
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .explore-btn:hover {
          transform: translateY(-5px) scale(1.03);
          background-color: #000 !important;
          color: ${limeGreen} !important;
          box-shadow: 0 15px 30px rgba(212, 255, 97, 0.3) !important;
        }
      `}</style>

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12 animate-step step-1">
          <span className="inline-block px-4 py-2 rounded-full border bg-gray-50 text-sm font-normal text-gray-800 shadow-sm mb-4">
            ◆ HowItWork ◆
          </span>
          <h2 className="font-bold text-3xl md:text-4xl mb-4">
            Build your career with us!
          </h2>
          <p className="text-gray-500 mx-auto" style={{ maxWidth: "700px" }}>
            Work in a fun, fast-paced environment where we value hard work and
            customer satisfaction.
          </p>
        </div>

        <div className="relative py-4 mx-auto" style={{ maxWidth: "900px" }}>
          {/* Timeline Line */}
          <div
            className="hidden md:block absolute"
            style={{
              left: "45px",
              top: "40px",
              bottom: "40px",
              width: "2px",
              borderLeft: "1.5px dashed #dee2e6",
              zIndex: 0,
            }}
          ></div>

          {steps.map((step) => (
            <div
              key={step.id}
              className={`step-row grid grid-cols-1 md:grid-cols-12 gap-4 mb-6 items-start relative animate-step step-${step.id}`}
              style={{ zIndex: 1 }}
            >
              <div className="md:col-span-2 flex justify-center md:justify-start mb-3 md:mb-0">
                <div
                  className="step-label flex items-center justify-center font-bold shadow-sm"
                  style={{
                    backgroundColor: limeGreen,
                    width: "90px",
                    height: "45px",
                    borderRadius: "10px",
                    fontSize: "0.85rem",
                  }}
                >
                  <span className="mr-2">{step.icon}</span> Step {step.id}
                </div>
              </div>

              <div className="md:col-span-10">
                <div
                  className="how-card p-6 md:p-8 text-white rounded-3xl shadow-sm"
                  style={{ backgroundColor: "#1a1a1a" }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                    <div className="lg:col-span-5 text-center lg:text-left">
                      <h3
                        className="step-title font-bold mb-0 transition-colors"
                        style={{ fontSize: "1.6rem" }}
                      >
                        {step.title}
                      </h3>
                    </div>
                    <div className="lg:col-span-7">
                      <p
                        className="text-gray-400 mb-0 text-center lg:text-left"
                        style={{ lineHeight: "1.6", fontSize: "0.95rem" }}
                      >
                        {step.text}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 mb-12 animate-step step-3">
          <button
            className="explore-btn font-bold px-10 py-3 border-0 shadow-lg"
            style={{
              backgroundColor: limeGreen,
              color: "black",
              borderRadius: "12px",
              fontSize: "1rem",
              letterSpacing: "0.5px",
            }}
          >
            Get InTech
          </button>
        </div>
      </div>
    </section>
  )
}

export default Career
