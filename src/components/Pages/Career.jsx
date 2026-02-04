import React from 'react';
import { Container, Row, Col, Badge, Button } from 'react-bootstrap';

const Career = () => {
  const limeGreen = "#d4ff61";
  const darkCard = "#1a1a1a";

  const steps = [
    {
      id: 1,
      icon: "📋",
      title: "Pest Control Technician",
      text: "We are looking for a dedicated technician to join our field team. No prior experience needed—we provide full training, equipment, and a company vehicle."
    },
    {
      id: 2,
      icon: "📋",
      title: "Customer Support Specialist",
      text: "Help our customers live bug-free! You will handle inquiries, scheduling, and provide basic pest prevention advice over the phone. Remote options available."
    },
    {
      id: 3,
      icon: "😊",
      title: "Sales Representative",
      text: "Join our growing sales team. Great communication skills and a passion for helping people are all you need. We offer competitive commission structures."
    }
  ];

  return (
    /* ID lowercase-il career endru maatriyullēn, Navbar link-ukkaga */
    <div id="career" className="py-5 bg-white overflow-hidden">
      <style>{`
        /* 1. Step Label Hover Animation */
        .step-label {
          transition: all 0.3s ease;
          cursor: default;
        }
        .step-row:hover .step-label {
          transform: scale(1.1) rotate(-3deg);
          box-shadow: 0 10px 20px rgba(212, 255, 97, 0.3) !important;
        }

        /* 2. Black Card Hover Animation */
        .how-card {
          transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: 1px solid transparent;
        }
        .step-row:hover .how-card {
          transform: translateX(15px);
          background-color: #121a15 !important;
          border-color: ${limeGreen} !important;
          box-shadow: 0 20px 40px rgba(0,0,0,0.2) !important;
        }

        /* Mobile-il translate animation-ai kuraikkavum */
        @media (max-width: 768px) {
          .step-row:hover .how-card { transform: translateX(5px); }
        }

        .step-row:hover h3 {
          color: ${limeGreen} !important;
        }

        /* 3. Entrance Fade-in Animation */
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-step {
          animation: fadeInUp 0.8s ease forwards;
          opacity: 0;
        }
        .step-1 { animation-delay: 0.2s; }
        .step-2 { animation-delay: 0.4s; }
        .step-3 { animation-delay: 0.6s; }
      `}</style>

      <Container>
        {/* Header Section */}
        <div className="text-center mb-5 animate-step step-1">
          <Badge pill bg="light" text="dark" className="border px-3 py-2 mb-3 fw-normal shadow-sm">
            ◆ HowItWork ◆
          </Badge>
          <h2 className="fw-bold display-5 mb-3">Build your career with us!</h2>
          <p className="text-secondary mx-auto" style={{ maxWidth: '700px' }}>
            Work in a fun, fast-paced environment where we value hard work and customer satisfaction.
          </p>
        </div>

        {/* Timeline Section */}
        <div className="position-relative py-4 mx-auto" style={{ maxWidth: '900px' }}>
          
          {/* Dashed Line - Mobile-il sariyaaga hide aaga 'd-none d-md-block' */}
          <div className="timeline-line position-absolute d-none d-md-block" style={{
            left: '45px', top: '40px', bottom: '40px', width: '2px',
            borderLeft: '1.5px dashed #dee2e6', zIndex: 0
          }}></div>

          {steps.map((step, index) => (
            <Row key={index} className={`mb-4 align-items-start position-relative step-row animate-step step-${step.id}`} style={{ zIndex: 1 }}>
              
              {/* Step Label */}
              <Col xs={12} md={2} className="d-flex justify-content-center justify-content-md-start mb-3 mb-md-0">
                <div 
                  className="step-label d-flex align-items-center justify-content-center fw-bold shadow-sm"
                  style={{ 
                    backgroundColor: limeGreen, width: '90px', height: '45px', 
                    borderRadius: '10px', fontSize: '0.85rem'
                  }}
                >
                  <span className="me-2">{step.icon}</span> Step {step.id}
                </div>
              </Col>

              {/* Step Content Card */}
              <Col xs={12} md={10}>
                <div 
                  className="how-card p-4 p-md-5 text-white rounded-4 shadow-sm"
                  style={{ backgroundColor: darkCard }}
                >
                  <Row className="align-items-center">
                    <Col lg={5} className="mb-2 mb-lg-0 text-center text-lg-start">
                      <h3 className="fw-bold mb-0 transition-all" style={{ fontSize: '1.6rem' }}>{step.title}</h3>
                    </Col>
                    <Col lg={7}>
                      <p className="text-secondary mb-0 text-center text-lg-start" style={{ lineHeight: '1.6', fontSize: '0.95rem' }}>
                        {step.text}
                      </p>
                    </Col>
                  </Row>
                </div>
              </Col>
            </Row>
          ))}
        </div>

        {/* Bottom Button */}
        <div className="text-center mt-4 mb-5 animate-step step-3">
  <Button 
    className="fw-bold px-5 py-3 border-0 shadow-lg explore-btn"
    style={{ 
      backgroundColor: limeGreen, 
      color: 'black', 
      borderRadius: '12px',
      fontSize: '1rem',
      letterSpacing: '0.5px',
      position: 'relative',
      overflow: 'hidden',
      zIndex: 1
    }}
  >
   Get InTech
  </Button>

  <style>{`
    /* 1. Button Hover & Scale Effect */
    .explore-btn {
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    .explore-btn:hover {
      transform: translateY(-5px) scale(1.03);
      background-color: #000 !important;
      color: ${limeGreen} !important;
      box-shadow: 0 15px 30px rgba(212, 255, 97, 0.3) !important;
    }

    /* 2. Arrow Animation */
    .explore-btn:hover span {
      margin-left: 10px;
      transition: all 0.3s ease;
    }

    /* 3. Button Click Ripple Effect (Optional) */
    .explore-btn:active {
      transform: translateY(-2px) scale(0.98);
    }

    /* 4. Mobile Responsiveness */
    @media (max-width: 576px) {
      .explore-btn {
        width: 100%;
        padding: 15px 20px !important;
        font-size: 0.9rem;
      }
    }
  `}</style>
</div>
      </Container>
    </div>
  );
};

export default Career;