import React from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';

// Assets path logic
import s1 from '../../assets/s1.png';
import s2 from '../../assets/s2.png';
import s3 from '../../assets/s3.png';
import s4 from '../../assets/s4.png';
import s5 from '../../assets/s5.png';
import s6 from '../../assets/s6.png';

const Services = () => {
  const limeGreen = "#d4ff61";

  const serviceList = [
    { title: "Cockroach Conquerors", text: "Roaches are tough, but we're tougher! Our team eliminates these sneaky pests, leaving your home clean and critter-free.", img: s1 },
    { title: "Mosquito-Free Zone", text: "Stop scratching and start relaxing! Our mosquito control service keeps your yard bite-free, so you can enjoy your outdoor space all season long.", img: s2 },
    { title: "Wasp Removal", text: "Our professional wasp nest removal service focuses on safely and effectively eliminating these nests while prioritizing the well-being of your family and pets.", img: s3, active: true },
    { title: "Rodent Relocation", text: "Mice or rats sneaking around? Not for long! We safely and humanely relocate rodents, keeping your home safe and sound.", img: s4 },
    { title: "Spider Spotter", text: "Don't let spiders spin their webs in your home! Our spider patrol ensures every nook and cranny is spider-free.", img: s5 },
    { title: "Ant Eviction", text: "Tired of ants marching through your home? Our team specializes in evicting these tiny invaders, so you can reclaim your space.", img: s6 }
  ];

  return (
    <div id="services" style={{ backgroundColor: '#050a08', color: 'white', padding: '40px 0' }}>
      <style>{`
        .service-card-animate {
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
        }

       
        @media (min-width: 992px) {
          .service-card-animate:hover {
            transform: translateY(-10px);
            background-color: #121a15 !important;
            border-color: ${limeGreen} !important;
            box-shadow: 0 10px 25px rgba(212, 255, 97, 0.15) !important;
          }
          .service-card-animate:hover .card-img-hover {
            transform: scale(1.08);
          }
        }

        .image-container-zoom {
          overflow: hidden;
          border-radius: 12px;
          height: 220px;
          width: 100%;
        }

     
        @media (max-width: 576px) {
          .image-container-zoom {
            height: 200px;
          }
          .display-6 {
            font-size: 1.8rem !important;
          }
        }

        .card-img-hover {
          transition: transform 0.6s ease;
        }

        .know-more-link {
          transition: all 0.3s ease;
          color: #6c757d;
        }

        .service-card-animate:hover .know-more-link {
          color: ${limeGreen} !important;
          padding-left: 5px;
        }
      `}</style>

      <Container>
        
        <div className="text-center mb-5 px-3">
          <Badge pill bg="dark" className="border border-secondary px-3 py-2 mb-3 fw-normal" style={{ color: limeGreen }}>
            ◆ Our Services ◆
          </Badge>
          <h2 className="fw-bold mb-3 display-6">
            Pest problem? <br className="d-block d-sm-none" /> We’ve got your back!
          </h2>
          <p className="text-secondary mx-auto small" style={{ maxWidth: '600px' }}>
            We tackle all kinds of pests with a smile! Whether they're creeping, crawling, or flying, our expert team will show them the door.
          </p>
        </div>

      
        <Row className="g-4 px-2">
          {serviceList.map((service, index) => (
            <Col xs={12} lg={6} key={index}>
              <Card 
                className="h-100 rounded-4 border-0 overflow-hidden service-card-animate" 
                style={{ 
                  backgroundColor: '#0d1310',
                  color: 'white',
                  border: service.active ? `2px solid #007bff` : '1px solid #1a221e'
                }}
              >
   
                <Row className="g-0 h-100 align-items-center flex-column-reverse flex-md-row">
                  
         
                  <Col xs={12} md={7} className="p-4 d-flex flex-column justify-content-center">
                    <h5 className="fw-bold mb-2 text-center text-md-start">{service.title}</h5>
                    <p className="text-secondary small mb-3 text-center text-md-start" style={{ lineHeight: '1.5' }}>
                      {service.text}
                    </p>
                    <div className="text-center text-md-start">
                      <a href="#contact" className="text-decoration-none small fw-bold know-more-link">
                        <span className="me-2">→</span> Know More
                      </a>
                    </div>
                  </Col>

                 
                  <Col xs={12} md={5} className="p-3">
                    <div className="image-container-zoom shadow-sm">
                      <Card.Img 
                        src={service.img} 
                        className="h-100 w-100 card-img-hover" 
                        style={{ objectFit: 'cover' }} 
                      />
                    </div>
                  </Col>

                </Row>
              </Card>
            </Col>
          ))}
        </Row>

      
        <div className="text-center mt-5">
          <Button 
  style={{ 
    backgroundColor: limeGreen, 
    color: 'black', 
    border: 'none',
    fontWeight: '600',
    padding: '12px 40px',
    borderRadius: '8px',
    transition: 'all 0.2s ease-in-out'
  }}
  className="shadow-sm w-xs-100"
  onMouseEnter={(e) => {
    e.target.style.opacity = '0.9';
    e.target.style.transform = 'scale(1.02)';
  }}
  onMouseLeave={(e) => {
    e.target.style.opacity = '1';
    e.target.style.transform = 'scale(1)';
  }}
>
  See Pricing
</Button>
        </div>
      </Container>
    </div>
  );
};

export default Services;