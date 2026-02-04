import React from 'react';
import { Container, Row, Col, Image, Badge } from 'react-bootstrap';

import aboutImg from "../../assets/about-image.png";

const About = () => {
  
  const animationStyles = `
    @keyframes shakeEffect {
      0% { transform: translateX(0); }
      25% { transform: translateX(-5px) rotate(-1deg); }
      50% { transform: translateX(5px) rotate(1deg); }
      75% { transform: translateX(-5px) rotate(-1deg); }
      100% { transform: translateX(0); }
    }

    .stat-badge {
      transition: all 0.3s ease;
      cursor: pointer;
    }

   
    .stat-badge:hover {
      animation: shakeEffect 0.4s ease-in-out;
      background-color: #ffffff !important;
      border-color: #d4ff61 !important; /* Theme Lime Green */
      box-shadow: 0 4px 15px rgba(212, 255, 97, 0.2);
    }

  
    .stat-badge:hover small {
      transform: scale(1.02);
      display: inline-block;
    }
  `;

  return (
    <div id="about" className="py-5 bg-white" style={{ fontFamily: 'sans-serif' }}>
  
      <style>{animationStyles}</style>

      <Container>
      
        <Row className="mb-4">
          <Col lg={15}>
            <div className="mb-3">
              <Badge pill bg="light" text="dark" className="border px-3 py-2 fw-normal">
                • About Us •
              </Badge>
            </div>
            <h2 className="display-7 fw-normal text-dark" style={{ lineHeight: '1.3' }}>
              <span className="fw-bold">Bug Hunters</span> <span className="text-secondary">is your partners in creating a</span>{' '}
              <span className="fw-bold">safe, comfortable, and pest-free space!</span>{' '}
              <span className="text-secondary">With over </span>
              <span className="fw-bold">15 years of experience</span>,{' '}
              <span className="text-secondary">we've perfected the art of protecting homes and businesses from unwelcome critters.</span>
            </h2>
          </Col>
        </Row>

    
        <Row className="g-6 align-items-center">
       
          <Col lg={6}>
            <Image
              src={aboutImg}
              fluid
              className="rounded-4 shadow-sm"
              style={{ width: '100%', height: '500px', objectFit: 'cover' }}
            />
          </Col>

     
          <Col lg={6}>
            <div className="ps-lg-6">
              <p className="text-secondary mb-4" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                We've mastered the art of evicting unwanted critters using safe, eco-friendly methods that protect your family and the planet.
              </p>
              <p className="text-secondary mb-5" style={{ fontSize: '1.05rem' }}>
                Ready to <span className="text-dark fw-bold">take back your home?</span> We're here to help, with fast, reliable service and a smile!
              </p>

             
              <Row className="g-3">
                <Col xs={6} md={6}>
                  <div className="d-flex align-items-center p-2 border rounded-pill bg-light stat-badge shadow-sm">
                    <span className="me-2 ms-2">🛡️</span>
                    <small className="fw-bold">1,500+ <span className="text-secondary fw-normal text-dark">Homes Protected</span></small>
                  </div>
                </Col>

                <Col xs={6} md={6}>
                  <div className="d-flex align-items-center p-2 border rounded-pill bg-light stat-badge shadow-sm">
                    <span className="me-2 ms-2">🏅</span>
                    <small className="fw-bold">15+ <span className="text-secondary fw-normal text-dark">Years of Expertise</span></small>
                  </div>
                </Col>

                <Col xs={6} md={6}>
                  <div className="d-flex align-items-center p-2 border rounded-pill bg-light stat-badge shadow-sm">
                    <span className="me-2 ms-2">🕷️</span>
                    <small className="fw-bold">25M+ <span className="text-secondary fw-normal text-dark">Bugs Busted</span></small>
                  </div>
                </Col>

                <Col xs={6} md={6}>
                  <div className="d-flex align-items-center p-2 border rounded-pill bg-light stat-badge shadow-sm">
                    <span className="me-2 ms-2">👌</span>
                    <small className="fw-bold">99.9% <span className="text-secondary fw-normal text-dark">Success Rate</span></small>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default About;