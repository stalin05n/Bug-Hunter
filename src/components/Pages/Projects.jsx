import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';


import videoThumbnail from '../../assets/expert-video-bg.png'; 

const ExpertVideoSection = () => {
  const limeGreen = "#d4ff61";

  return (
    
    <div id="projects" className="py-5 section-wrapper" style={{ backgroundColor: '#050a08', color: 'white' }}>
      <Container className="py-4 py-md-5">
        
     
        <div className="mb-5 text-center text-md-start">
          <h2 className="fw-bold mb-3" style={{ fontSize: 'clamp(1.5rem, 4.5vw, 2.8rem)', lineHeight: '1.2' }}>
            Your local pest control experts with <br className="d-none d-lg-block" />
            a mission to make every home and <br className="d-none d-lg-block" />
            business pest-free!
          </h2>
          <p className="fs-4 fw-normal opacity-75 mb-0">
            We're problem solvers! We've spent over a decade perfecting our craft
          </p>
        </div>

        <Row className="g-5 align-items-center">
          <Col lg={7} md={12}>
            <div className="rounded-4 overflow-hidden position-relative shadow-lg video-wrapper" 
                 style={{ height: 'clamp(280px, 50vh, 480px)', border: '1px solid rgba(255,255,255,0.1)' }}>
              
              <img 
                src={videoThumbnail} 
                alt="Pest Control Expert Video" 
                className="w-100 h-100 object-fit-cover"
              />

              <div className="position-absolute top-50 start-50 translate-middle">
                <div className="play-button-circle d-flex align-items-center justify-content-center rounded-circle" 
                     style={{ backgroundColor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', width: '85px', height: '85px', cursor: 'pointer' }}>
                  <div className="play-icon"></div>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={5} md={12}>
            <div className="ps-lg-4 mt-4 mt-lg-0">
              <ul className="list-unstyled mb-5">
                {[
                  "We don't just treat the problem—we stay ahead of it! Our proactive monitoring service tracks pest activity before it becomes a major issue.",
                  "Our treatments are tough on pests but gentle on your loved ones. We use non-toxic, eco-friendly products that are safe for children and pets.",
                  "If you're not happy, we're not happy. We offer a full satisfaction guarantee—if pests return, so do we, free of charge!"
                ].map((text, i) => (
                  <li key={i} className="mb-4 d-flex align-items-start gap-3">
                    <div style={{ color: limeGreen, fontSize: '1.4rem', marginTop: '-4px' }}>●</div>
                    <p className="text-white-50 small mb-0 lh-lg" style={{ fontSize: '0.95rem' }}>
                      {text}
                    </p>
                  </li>
                ))}
              </ul>

              <Button 
                style={{ backgroundColor: limeGreen, color: 'black', borderRadius: '12px' }}
                className="fw-bold px-5 py-3 border-0 shadow-lg w-100 w-md-auto btn-cta"
              >
                Request For Custom Service
              </Button>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Internal CSS for Animations and Custom Icons */}
      <style>{`
        .play-icon {
          width: 0; height: 0; 
          border-top: 15px solid transparent; 
          border-bottom: 15px solid transparent; 
          border-left: 25px solid white; 
          margin-left: 8px;
        }

        .video-wrapper:hover img {
          transform: scale(1.05);
          transition: transform 1s ease;
        }

        .play-button-circle:hover {
          transform: scale(1.1);
          background-color: rgba(255,255,255,0.25) !important;
          transition: 0.3s ease;
        }

        .btn-cta:hover {
          background-color: #f0e9e9 !important;
          transform: translateY(-3px);
          transition: all 0.3s ease;
        }

        @media (max-width: 768px) {
          .display-4 { font-size: 2rem !important; }
          .video-wrapper { height: 350px !important; }
          .text-center { text-align: center !important; }
        }
      `}</style>
    </div>
  );
};

export default ExpertVideoSection;