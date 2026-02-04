import React from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';

// Assets image path sariyaaga iruppathai urudhi seiyungal
import happyHomeImg from '../../assets/happy-home.png'; 

const Pricing = () => {
  const limeGreen = "#d4ff61";

  const reasons = [
    { icon: "👤", title: "Customer First, Always!", text: "Your satisfaction is our top priority. We're not happy until your home is pest-free." },
    { icon: "🛡️", title: "Expert Pest Busters", text: "We know exactly how to handle any pest situation from ants to rodents." },
    { icon: "🍃", title: "Eco-Friendly Solutions", text: "Safe, eco-friendly treatments that target pests without harming family or pets." },
    { icon: "✅", title: "99.9% Success Rate", text: "Our proven methods deliver results! Trust us to get the job done right." },
    { icon: "⏱️", title: "Fast & Friendly Service", text: "Our team is here to make your experience smooth from start to finish." },
    { icon: "📝", title: "Customized Plans", text: "Tailored pest control solutions specifically designed for your unique needs." }
  ];

  return (
    // ID-ai sariyaaga "pricing" endru mathiyullēn (Small 'p')
    <div id="pricing" className="py-5 bg-white overflow-hidden shadow-navigation">
      <Container className="py-2 py-md-5">
        
        {/* SECTION 1: WHY CHOOSE US */}
        <Row className="mb-5 align-items-center">
          <Col lg={4} className="mb-5 mb-lg-0 text-center text-lg-start">
            <Badge pill bg="light" text="dark" className="border px-3 py-2 mb-3 fw-normal">
              ◆ Why Choose Us? ◆
            </Badge>
            <h2 className="display-4 fw-bold" style={{ lineHeight: '1.1' }}>
              Why we are your <br className="d-none d-md-block" /> best choice!
            </h2>
          </Col>
          <Col lg={8}>
            <Row className="g-4">
              {reasons.map((reason, idx) => (
                <Col md={6} key={idx} xs={12}>
                  <div className="d-flex align-items-start gap-3 p-2">
                    <div 
                      className="d-flex align-items-center justify-content-center rounded-3 p-2"
                      style={{ backgroundColor: '#000', minWidth: '45px', height: '45px', color: limeGreen, fontSize: '1.2rem' }}
                    >
                      {reason.icon}
                    </div>
                    <div>
                      <h5 className="fw-bold mb-2" style={{ fontSize: '1.1rem' }}>{reason.title}</h5>
                      <p className="text-secondary small mb-0" style={{ lineHeight: '1.5' }}>
                        {reason.text}
                      </p>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>

        <hr className="my-5 opacity-25 d-none d-md-block" />

        {/* SECTION 2: BANNER */}
        <div className="rounded-5 overflow-hidden position-relative mt-4 mt-md-5 shadow-lg banner-wrapper" 
             style={{ height: 'clamp(400px, 70vh, 650px)' }}>
          <img 
            src={happyHomeImg} 
            alt="Life is better without bugs" 
            className="w-100 h-100 object-fit-cover banner-image"
          />
          <div className="position-absolute bottom-0 start-0 w-100 p-3 p-md-5 d-flex justify-content-end align-items-end flex-column text-end overlay-bottom">
             <div className="white-separator mb-3"></div>
             <p className="text-white fw-medium banner-description px-2">
                Life is just better without bugs! Fresh air, peaceful nights, <br className="d-none d-md-block" />
                and no creepy crawlers—because a pest-free home <br className="d-none d-md-block" />
                is a happy home!
             </p>
          </div>
        </div>
      </Container>

      <style>{`
        /* Smooth Scrolling logic */
        html { scroll-behavior: smooth; }
        
        #pricing { scroll-margin-top: 80px; } /* Navbar height-kku ethamathiri gap tharum */

        .overlay-bottom {
          background: linear-gradient(transparent, rgba(0,0,0,0.6) 90%);
          width: 100%;
          padding-top: 100px !important;
        }

        .white-separator {
          width: 80%;
          max-width: 450px;
          height: 1.5px;
          background-color: rgba(255,255,255,0.8);
        }

        .banner-description {
          font-size: clamp(0.95rem, 2.5vw, 1.3rem);
          line-height: 1.4;
          max-width: 600px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        }

        @media (max-width: 768px) {
          .display-4 { font-size: 2.2rem !important; }
          .banner-wrapper { height: 400px !important; border-radius: 30px !important; }
          .overlay-bottom { text-align: center !important; align-items: center !important; }
          .banner-description { text-align: center; font-size: 1rem; }
        }
      `}</style>
    </div>
  );
};

export default Pricing;