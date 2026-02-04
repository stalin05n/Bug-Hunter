import React, { useState } from 'react';
import { Container, Row, Col, Button, Image } from 'react-bootstrap';

import h1img from '../assets/h1.png'; 
import h2img from '../assets/h2.png';

const Hero = () => {
  const limeGreen = "#d4ff61";
  const darkBg = "#0a0a0a";
  
  const [isHovered, setIsHovered] = useState(false);

  const buttonStyle = {
    backgroundColor: limeGreen,
    color: 'black',
    border: 'none',
    fontWeight: 'bold',
    padding: '12px 48px',
    borderRadius: '8px',
    transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    boxShadow: isHovered 
      ? `0 10px 20px rgba(212, 255, 97, 0.3)` 
      : '0 4px 6px rgba(0, 0, 0, 0.1)',
    transform: isHovered 
      ? 'translateY(-5px) scale(1.05)' 
      : 'translateY(0) scale(1)',
    cursor: 'pointer'
  };

  return (
    <div style={{ backgroundColor: darkBg, color: 'white', padding: '80px 0' }}>
      <Container>
        <Row className="mb-5">
        
          <Col lg={8}>
            <h1 className="display-3 fw-bold mb-4" style={{ lineHeight: '1.1', letterSpacing: '-1px' }}>
              Taking care of pests so you <br />
              can <span style={{ color: limeGreen }}>relax</span> and <span style={{ color: limeGreen }}>breathe</span> easy.
            </h1>
          </Col>
          
        
          <Col lg={4} className="pt-2">
            <p className="text-secondary mb-4" 
              style={{ 
                maxWidth: '400px', 
                lineHeight: '1.5',
                textAlign: 'left', 
                fontSize: '14px'
              }}>
              Unwanted guests? Not anymore! Our expert team is here to make sure your home is pest-free, stress-free, and 100% comfortable.
            </p>

          
            <div className="d-flex justify-content-start">
              <Button 
                style={buttonStyle}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
                onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(-5px) scale(1.05)'}
              >
                Get Started
              </Button>
            </div>
          </Col>
        </Row>


        <Row className="g-4">
          <Col md={8}>
            <div className="position-relative overflow-hidden rounded-4 shadow-lg h-100">
              <Image src={h1img} fluid className="w-100 h-100" style={{ minHeight: '550px', objectFit: 'cover' }} />
              <div className="position-absolute bottom-0 start-0 m-4 p-4 rounded-4 d-none d-sm-block" 
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255, 255, 255, 0.2)', maxWidth: '450px' }}>
                <div className="d-flex align-items-start text-start">
                  <div className="bg-dark rounded p-2 me-3" style={{ border: `1px solid ${limeGreen}` }}>🐞</div>
                  <div>
                    <h6 className="fw-bold mb-1 text-white">Bug Hunters, At Your Service!</h6>
                    <p className="small mb-0 text-white-50" style={{ fontSize: '0.85rem' }}>
                      We don't just get rid of pests—we kick them out with style!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Col>
          <Col md={4}>
            <Image src={h2img} fluid className="rounded-4 w-100 h-100 shadow-lg" style={{ objectFit: 'cover', minHeight: '550px' }} />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Hero;