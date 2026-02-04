import React from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';

import b1 from '../../assets/b1.png'; 
import b2 from '../../assets/b2.png';
import b3 from '../../assets/b3.png'; 
import p1 from '../../assets/p1.png'; 
import p2 from '../../assets/p2.png';

const Blog = () => {
  const limeGreen = "#d4ff61";

  const blogs = [
    {
      category: "Tips",
      author: "Ethan Marshall",
      authorImg: p1,
      title: "Top 7 Pest Control Tips for a Bug-Free Home",
      date: "June 6, 2024",
      image: b1,
      featured: true
    },
    {
      category: "Product Review",
      author: "Rufus Carter",
      authorImg: p2,
      title: "EcoGuard Pest Repellent Spray: Safe for Your Family and Pets",
      date: "September 29, 2024",
      image: b2,
      featured: true
    },
    {
      category: "Articles",
      author: "Rufus Carter",
      authorImg: p2,
      title: "New Innovations in Pest Control: What's Coming in 2024",
      date: "June 6, 2024",
      image: b3,
      featured: true
    }
  ];

  return (
    <div id="blog" className="py-5 bg-white">
      <Container>
        {/* Header Section */}
        <div className="text-center mb-5">
          <Badge pill bg="light" text="dark" className="border px-3 py-2 mb-3 fw-normal">
            ◆ Our Blogs ◆
          </Badge>
          <h2 className="fw-bold display-5 mb-3">Pest control 101: Mastering <br className="d-none d-md-block" /> your home defense</h2>
          <p className="text-secondary mx-auto" style={{ maxWidth: '700px' }}>
            Our blog breaks down the best practices for keeping your home pest-free, with easy-to-follow guides and expert insights.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <Row className="g-4 mb-5">
          {blogs.map((blog, index) => (
            <Col lg={4} md={6} key={index}>
              <Card className="border-0 h-100 blog-card">
                {/* Image Section with Featured Badge */}
                <div className="position-relative overflow-hidden rounded-4 mb-3" style={{ height: '250px' }}>
                  <Card.Img 
                    src={blog.image} 
                    className="h-100 w-100 object-fit-cover transition-transform" 
                    alt={blog.title}
                  />
                  {blog.featured && (
                    <div className="position-absolute top-0 start-0 m-3">
                      <Badge bg="rgba(255,255,255,0.2)" className="backdrop-blur px-2 py-1 fw-normal border border-white border-opacity-25" style={{ backdropFilter: 'blur(10px)', color: 'white' }}>
                        ✨ Featured
                      </Badge>
                    </div>
                  )}
                </div>

                <Card.Body className="p-0">
                  {/* Category and Author info */}
                  <div className="d-flex align-items-center mb-2 gap-2">
                    <Badge bg="light" text="dark" className="border fw-normal px-2 py-1" style={{ fontSize: '0.7rem' }}>
                      {blog.category}
                    </Badge>
                    <div className="d-flex align-items-center">
                      <img src={blog.authorImg} className="rounded-circle me-1" style={{ width: '20px', height: '20px', objectFit: 'cover' }} alt="author" />
                      <span className="text-muted fw-bold" style={{ fontSize: '0.75rem' }}>{blog.author}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h5 className="fw-bold mb-2 blog-title" style={{ fontSize: '1.1rem', lineHeight: '1.4' }}>
                    {blog.title}
                  </h5>

                  {/* Date */}
                  <small className="text-muted">{blog.date}</small>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Explore Button */}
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
    Explore all blogs 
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

      {/* Internal CSS for Hover effects */}
      <style>{`
        .blog-card {
          cursor: pointer;
          transition: transform 0.3s ease;
        }
        .blog-card:hover .object-fit-cover {
          transform: scale(1.05);
        }
        .blog-title:hover {
          color: #000;
          text-decoration: underline;
        }
        .transition-transform {
          transition: transform 0.5s ease;
        }
      `}</style>
    </div>
  );
};

export default Blog;