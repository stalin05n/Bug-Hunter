import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';

import v1 from '../../assets/v1.png'; 
import v2 from '../../assets/v2.png';
import a1 from '../../assets/a1.png'; 
import a2 from '../../assets/a2.png'; 
import a3 from '../../assets/a3.png'; 
import a4 from '../../assets/a4.png'; 

const Customer = () => {
  const limeGreen = "#d4ff61";

  const reviews = [
    { source: "Facebook Review", title: "No More Crawlies!", text: "Since moving into the basement, I haven't seen a single bug. Super friendly service, and done in no time. Highly recommend!", author: "Sarah M." },
    { source: "Google Review", title: "Quick and No More Pests!", text: "Had an invasion in my kitchen, but after one visit, they vanished overnight! Staff was so helpful and explained everything clearly.", author: "James L." },
    { source: "Trustpilot Review", title: "Uninvited Guests!", text: "Battling with spiders for weeks, I finally called these guys, and wow! The service was thorough. My home feels like home again.", author: "Chris K." },
    { source: "Facebook Review", title: "Best Control Around!", text: "Found a wasp nest in my backyard. They handled it like pros. Safe for my kids and pets. Would recommend to everyone!", author: "Emily R." },
    { source: "Google Review", title: "Thing of the Past!", text: "Finally battling cockroaches in my apartment. These guys were professional, fast, and now my kitchen is bug-free.", author: "Alaric B." }
  ];

  return (
    <div id="reviews" className="py-5 bg-white">
      <Container>
        {/* Header Section */}
        <div className="text-center mb-5 px-2">
          <Badge pill bg="light" text="dark" className="border px-3 py-2 mb-3 fw-normal">
            <span>◆ Customer Stories ◆</span>
          </Badge>
          <h2 className="fw-bold display-6 display-md-5">What our happy customers <br className="d-none d-md-block" /> are buzzing about!</h2>
        </div>

        {/* 1. Horizontal Scroll Cards Section with Correct Spacing */}
        <div 
          className="d-flex overflow-auto pb-4 mb-5 hide-scrollbar" 
          style={{ 
            gap: '24px', // Cards-ukku naduvula sariyaana space
            padding: '10px 5px',
            scrollSnapType: 'x mandatory',
            scrollPadding: '20px'
          }}
        >
          {reviews.map((rev, index) => (
            <Card key={index} className="border-0 p-4 flex-shrink-0 review-card-shadow" style={{ 
              width: '300px', 
              backgroundColor: '#f5f5f0', 
              borderRadius: '24px',
              scrollSnapAlign: 'start',
              transition: 'transform 0.3s ease'
            }}>
              <small className="text-secondary mb-3 d-block fw-semibold" style={{ fontSize: '0.75rem', letterSpacing: '0.5px' }}>
                {rev.source.toUpperCase()}
              </small>
              <h6 className="fw-bold mb-3" style={{ fontSize: '1.1rem' }}>{rev.title}</h6>
              <p className="small text-muted mb-4" style={{ lineHeight: '1.6' }}>"{rev.text}"</p>
              <footer className="fw-bold mt-auto text-dark">{rev.author}</footer>
            </Card>
          ))}
        </div>

        {/* 2. Video Testimonials Row */}
        <Row className="g-4 mb-5 px-1 px-md-0">
          {[
            { img: v1, name: "Lucian H.", loc: "Carmel, IN", title: "Highly recommend!", quote: "These guys are amazing! They got rid of our termite problem fast and efficiently..." },
            { img: v2, name: "Alaric B.", loc: "Wilmington, DE", title: "You guys are the BEST!", quote: "I had ants crawling all over my kitchen... I'm so impressed with how quickly they worked..." }
          ].map((video, idx) => (
            <Col lg={6} md={12} key={idx}>
              <div className="rounded-4 overflow-hidden h-100 d-flex flex-column flex-md-row shadow-sm bg-light testimonial-video-card">
                <div className="w-100 position-relative video-container" style={{ flex: '1' }}>
                  <img src={video.img} className="w-100 h-100 object-fit-cover" alt={video.name} style={{ minHeight: '260px' }} />
                  <div className="position-absolute top-50 start-50 translate-middle">
                    <div className="play-btn-wrapper">
                      <div className="play-btn-glass">
                        <div className="play-triangle"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4 d-flex flex-column justify-content-center" style={{ flex: '1.2' }}>
                  <h6 className="fw-bold mb-2">{video.title}</h6>
                  <p className="small text-muted mb-3 italic">"{video.quote}"</p>
                  <div className="mt-2">
                    <span className="fw-bold d-block">{video.name}</span>
                    <small className="text-secondary">{video.loc}</small>
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>

        {/* 3. Bottom Footer Bar */}
        <div className="rounded-4 rounded-pill-md p-3 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 shadow-sm border" style={{ backgroundColor: limeGreen }}>
          <div className="d-flex align-items-center">
             <div className="d-flex me-3">
                <img src={a1} className="rounded-circle border border-white border-2" style={{ width: '40px', height: '40px', objectFit: 'cover' }} alt="u1" />
                <img src={a2} className="rounded-circle border border-white border-2" style={{ width: '40px', height: '40px', objectFit: 'cover', marginLeft: '-15px' }} alt="u2" />
                <img src={a3} className="rounded-circle border border-white border-2" style={{ width: '40px', height: '40px', objectFit: 'cover', marginLeft: '-15px' }} alt="u3" />
                <img src={a4} className="rounded-circle border border-white border-2" style={{ width: '40px', height: '40px', objectFit: 'cover', marginLeft: '-15px' }} alt="u4" />
             </div>
             <span className="fw-bold small">300+ happy clients shared stories</span>
          </div>
          <a href="#all-stories" className="btn btn-dark rounded-pill px-4 py-2 fw-bold text-decoration-none d-flex align-items-center shadow-sm">
            Read All Stories <span className="ms-2">→</span>
          </a>
        </div>
      </Container>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        .review-card-shadow:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.05);
        }

        .play-btn-wrapper {
          position: relative; width: 70px; height: 70px;
          display: flex; align-items: center; justify-content: center; cursor: pointer;
        }

        .play-btn-glass {
          width: 60px; height: 60px;
          background: rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.4);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.3s ease;
        }

        .play-triangle {
          width: 0; height: 0;
          border-top: 10px solid transparent;
          border-left: 16px solid white;
          border-bottom: 10px solid transparent;
          margin-left: 4px;
        }

        .video-container:hover .play-btn-glass {
          background: rgba(255, 255, 255, 0.4);
          transform: scale(1.1);
        }

        .play-btn-wrapper::after {
          content: ''; position: absolute;
          width: 60px; height: 60px;
          border-radius: 50%; border: 2px solid white;
          animation: pulse 2s infinite; opacity: 0;
        }

        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(1.5); opacity: 0; }
        }

        @media (max-width: 768px) {
          .rounded-pill-md { border-radius: 20px !important; }
        }
      `}</style>
    </div>
  );
};

export default Customer;