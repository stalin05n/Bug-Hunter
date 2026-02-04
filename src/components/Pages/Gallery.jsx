import React from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';

// Assets path - Intha images path-ai unga folder structure-kku thagundhapadi check pannikolvum
import g1 from '../../assets/g1.png'; 
import g2 from '../../assets/g2.png';
import g3 from '../../assets/g3.png';
import g4 from '../../assets/g4.png';

const Gallery = () => {
  const limeGreen = "#d4ff61";

  const galleryImages = [
    { id: 1, src: g1, alt: "Outdoor pest spraying" },
    { id: 2, src: g2, alt: "Kitchen inspection" },
    { id: 3, src: g3, alt: "Professional at work" },
    { id: 4, src: g4, alt: "Close up spraying" }
  ];

  return (
    <div id="gallery" className="py-5" style={{ backgroundColor: '#050a08', color: 'white' }}>
      <Container>
        {/* Section Header */}
        <div className="text-center mb-5">
          <Badge pill bg="dark" className="border border-secondary px-3 py-2 mb-3 fw-normal" style={{ color: limeGreen }}>
            ✦ Project Gallery ✦
          </Badge>
          <h2 className="fw-bold mb-3 display-5">Pest-free in action!</h2>
          <p className="text-secondary mx-auto" style={{ maxWidth: '600px' }}>
            Snapshots of our team tackling pests and protecting homes.
          </p>
        </div>

        {/* Gallery Grid */}
        <Row className="g-4">
          {galleryImages.map((item) => (
            <Col key={item.id} lg={3} md={6} xs={12}>
              <div className="gallery-card rounded-4 overflow-hidden position-relative shadow-lg" style={{ height: '400px' }}>
                <img 
                  src={item.src} 
                  alt={item.alt} 
                  className="w-100 h-100 object-fit-cover transition-all" 
                  style={{ transition: 'transform 0.5s ease' }}
                />
                {/* Hover Overlay */}
                <div className="gallery-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: 'rgba(212, 255, 97, 0.2)', opacity: 0, transition: 'opacity 0.3s ease' }}>
                   <span className="fw-bold text-dark bg-white px-3 py-2 rounded-pill shadow">View Gallery</span>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Internal CSS for Hover effects */}
      <style>{`
        .gallery-card:hover img {
          transform: scale(1.1);
        }
        .gallery-card:hover .gallery-overlay {
          opacity: 1 !important;
        }
        @media (max-width: 768px) {
          .display-5 { font-size: 2.2rem !important; }
          .gallery-card { height: 300px !important; }
        }
      `}</style>
    </div>
  );
};

export default Gallery;