import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';


import contactBg from "../../assets/contact-bg.png";
import instaIcon from '../../assets/instagram.png';
import fbIcon from '../../assets/facebook.png';
import twitterIcon from '../../assets/twitter.png';
import ytIcon from '../../assets/youtube.png';
import linkedinIcon from '../../assets/linkedin.png';

const ContactAndFooter = () => {
  const limeGreen = "#d4ff61";

  const socialLinks = [
    { name: 'Instagram', icon: instaIcon },
    { name: 'Facebook', icon: fbIcon },
    { name: 'Twitter', icon: twitterIcon },
    { name: 'Youtube', icon: ytIcon },
    { name: 'Linkedin', icon: linkedinIcon },
  ];

  return (
    <div style={{ backgroundColor: '#050a08', color: 'white' }}>
      
     
      <section id="contact" className="py-5">
        <Container>
          <div className="rounded-5 overflow-hidden shadow-lg position-relative" 
               style={{ 
                 minHeight: '600px', 
                 backgroundImage: `url(${contactBg})`, 
                 backgroundSize: 'cover', 
                 backgroundPosition: 'center' 
               }}>
            
            <div className="h-100 w-100 p-4 p-md-5 d-flex align-items-center justify-content-center" 
                 style={{ backgroundColor: 'rgba(0,0,0,0.65)', minHeight: '600px' }}>
              
              <div className="w-100" style={{ maxWidth: '550px' }}>
                <div className="text-center text-white mb-5">
                  <h2 className="fw-bold display-6 mb-3">Get your free estimate today!</h2>
                  <p className="opacity-75 small">Ready to say goodbye to unwanted guests? Fill out the form below for a customized estimate.</p>
                </div>

                <Form className="row g-3">
                  <Col md={6}><Form.Control placeholder="Enter name" className="py-3 border-0 rounded-3" /></Col>
                  <Col md={6}><Form.Control placeholder="Phone Number" className="py-3 border-0 rounded-3" /></Col>
                  <Col md={12}><Form.Control type="email" placeholder="Enter email" className="py-3 border-0 rounded-3" /></Col>
                  <Col md={12}>
                    <Form.Select className="py-3 border-0 rounded-3 text-secondary">
                      <option>Select service...</option>
                      <option>Cockroach Conquerors</option>
                      <option>Mosquito-Free Zone</option>
                    </Form.Select>
                  </Col>
                  <Col md={12}><Form.Control as="textarea" rows={4} placeholder="Message" className="border-0 rounded-3" /></Col>
                  <Col md={12}>
                    <Button className="w-100 py-3 fw-bold border-0 shadow-lg mt-2" style={{ backgroundColor: limeGreen, color: 'black', borderRadius: '12px' }}>Submit</Button>
                  </Col>
                </Form>
              </div>
            </div>
          </div>
        </Container>
      </section>

     
      <footer className="pt-5 pb-4 mt-5">
        <Container>
          <Row className="g-5 pb-5 border-bottom border-white border-opacity-10">
         
            <Col lg={4} md={6}>
              <div className="d-flex flex-column gap-3">
                <div className="d-flex align-items-center gap-3">
                  <span style={{ color: limeGreen, fontSize: '1.2rem' }}>📍</span>
                  <span className="small opacity-75">123 Main Street, Cityville, Stateburg, 98765</span>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <span style={{ color: limeGreen, fontSize: '1.2rem' }}>📞</span>
                  <span className="small opacity-75">(555) 123-4567</span>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <span style={{ color: limeGreen, fontSize: '1.2rem' }}>✉️</span>
                  <span className="small opacity-75">info@bugbuster.com</span>
                </div>
              </div>
            </Col>

            
            <Col lg={2} md={3} xs={6}>
              <h6 className="fw-bold mb-4" style={{ color: limeGreen }}>Menu</h6>
              <ul className="list-unstyled d-flex flex-column gap-2 small opacity-75">
                <li><a href="#" className="text-white text-decoration-none hover-lime">Home</a></li>
                <li><a href="#about" className="text-white text-decoration-none hover-lime">About</a></li>
                <li><a href="#pricing" className="text-white text-decoration-none hover-lime">Pricing</a></li>
                <li><a href="#projects" className="text-white text-decoration-none hover-lime">Projects</a></li>
                <li><a href="#gallery" className="text-white text-decoration-none hover-lime">Gallery</a></li>
                <li><a href="#blog" className="text-white text-decoration-none hover-lime">Blog</a></li>
                <li><a href="#review" className="text-white text-decoration-none hover-lime">Review</a></li>
                <li><a href="#contact" className="text-white text-decoration-none hover-lime">Contact</a></li>
              </ul>
            </Col>

          
            <Col lg={3} md={3} xs={6}>
              <h6 className="fw-bold mb-4" style={{ color: limeGreen }}>Services</h6>
              <ul className="list-unstyled d-flex flex-column gap-2 small opacity-75 text-white">
                <li>Cockroach Conquerors</li>
                <li>Mosquito-Free Zone</li>
                <li>Wasp Removal</li>
                <li>Rodent Relocation</li>
                <li>Spider Spotter</li>
                <li>Ant Eviction</li>
              </ul>
            </Col>

            
            <Col lg={3} md={12}>
              <h6 className="fw-bold mb-4">Newsletter</h6>
              <div className="d-flex flex-column gap-3 newsletter-box">
                <Form.Control placeholder="jane@framer.com" className="bg-dark border-0 text-white py-2 px-3" />
                <Button style={{ backgroundColor: limeGreen, color: 'black' }} className="border-0 py-2 fw-bold">Submit</Button>
              </div>
            </Col>
          </Row>

          <div className="py-5">
            <p className="text-center small mb-4 opacity-50">Follow us on:</p>
            <div className="d-flex flex-wrap gap-2 justify-content-center">
              {socialLinks.map((social) => (
                <div key={social.name} className="social-box px-4 py-3 rounded-2 small text-white-50 border border-white border-opacity-10 shadow-sm d-flex align-items-center gap-2">
                  <img src={social.icon} alt={social.name} style={{ width: '20px', height: '20px', objectFit: 'contain' }} />
                  <span>{social.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 text-center opacity-25 small border-top border-white border-opacity-10">
            © 2026 BugBusters Pest Control. All rights reserved.
          </div>
        </Container>
      </footer>

      <style>{`
        .hover-lime:hover { color: ${limeGreen} !important; transition: 0.3s; }
        .social-box { background: rgba(255,255,255,0.03); cursor: pointer; transition: 0.3s; min-width: 140px; justify-content: center; }
        .social-box:hover { background: rgba(255,255,255,0.1); color: white !important; transform: translateY(-3px); border-color: ${limeGreen} !important; }
        .newsletter-box input { border: 1px solid rgba(255,255,255,0.1) !important; }
        @media (max-width: 768px) { .display-6 { font-size: 1.8rem !important; } .social-box { min-width: 45%; } }
      `}</style>
    </div>
  );
};

export default ContactAndFooter;