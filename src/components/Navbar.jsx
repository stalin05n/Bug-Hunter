import React, { useState } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import logoImg from '../assets/b.png'; 

const CustomNavbar = () => {
  
  const [expanded, setExpanded] = useState(false);

  return (
    <Navbar 
      expanded={expanded} 
      onToggle={(isExpanded) => setExpanded(isExpanded)}
      bg="black" 
      variant="dark" 
      expand="lg" 
      className="py-3 sticky-top" 
      style={{ borderBottom: '1px solid #222' }}
    >
      <Container className="container-xxl">
        <Navbar.Brand href="#home" className="d-flex align-items-center fw-bold text-uppercase">
          <img 
            src={logoImg} 
            alt="LOGO" 
            style={{ width: '40px', height: '40px', marginRight: '10px' }} 
          /> 
          <span style={{ fontSize: '1.2rem', letterSpacing: '1px', color: 'white' }}>
           
          </span>
        </Navbar.Brand>

        
        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          
          <Nav className="ms-auto align-items-center text-center py-3 py-lg-0" style={{ fontSize: '13px', fontWeight: '500' }}>
            <Nav.Link href="#about" onClick={() => setExpanded(false)} className="px-3">About</Nav.Link>
            <Nav.Link href="#services" onClick={() => setExpanded(false)} className="px-3">Services</Nav.Link>
            <Nav.Link href="#pricing" onClick={() => setExpanded(false)} className="px-3">Pricing</Nav.Link>
            <Nav.Link href="#projects" onClick={() => setExpanded(false)} className="px-3">Projects</Nav.Link>
            <Nav.Link href="#gallery" onClick={() => setExpanded(false)} className="px-3">Gallery</Nav.Link>
            <Nav.Link href="#blog" onClick={() => setExpanded(false)} className="px-3">Blog</Nav.Link>
            <Nav.Link href="#reviews" onClick={() => setExpanded(false)} className="px-3">Reviews</Nav.Link>
            <Nav.Link href="#career" onClick={() => setExpanded(false)} className="px-3">Career</Nav.Link>
            <Nav.Link href="#contact" onClick={() => setExpanded(false)} className="px-3">Contact</Nav.Link>
            
            <span className="text-secondary d-none d-lg-inline px-2">|</span>
            
            <Nav.Link 
              href="#tutorial" 
              onClick={() => setExpanded(false)} 
              className="px-3 text-white fw-bold" 
              style={{ color: '#d4ff61 !important' }} 
            >
              Tutorial
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default CustomNavbar;