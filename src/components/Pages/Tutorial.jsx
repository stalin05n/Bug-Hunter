import React from 'react';
import { Container, Accordion, Badge } from 'react-bootstrap';

const FAQSection = () => {
  const bgSoft = "#f5f5f0"; 

  const faqData = [
    { id: "0", q: "How do I know if I need pest control?", a: "If you've spotted creepy crawlies like ants, cockroaches, or rodents, or you've noticed droppings, nests, or strange noises in the walls, it's time to call us! Even if you're not sure, it's better to be safe than sorry—pests don't wait!" },
    { id: "1", q: "Is your pest control safe for pets and kids?", a: "Yes, we prioritize safety. We use hospital-grade, eco-friendly products that are safe for children and pets once the treatment has dried." },
    { id: "2", q: "How long does a treatment take?", a: "A standard residential treatment usually takes between 45 to 90 minutes. For larger properties or specialized services like termite control, it might take a bit longer." },
    { id: "3", q: "Can I customize the dashboard to focus on specific metrics?", a: "Our client portal allows you to track specific pest activity, view past service reports, and manage upcoming maintenance schedules tailored to your home's needs." },
    { id: "4", q: "Will I need more than one treatment?", a: "While some issues are solved in one visit, many pests require a follow-up or a maintenance plan to ensure they don't return." },
    { id: "5", q: "Do you offer preventative services?", a: "Absolutely! We offer monthly and quarterly protection plans that create a shield around your home, stopping pests before they ever get inside." },
    { id: "6", q: "What types of pests do you handle?", a: "We handle a wide variety including cockroaches, ants, spiders, rodents, wasps, mosquitoes, and termites. If it crawls or flies, we can manage it!" }
  ];

  return (
    <section id="tutorial" className="py-5" style={{ backgroundColor: bgSoft, minHeight: '100vh' }}>
      <Container className="py-4 py-md-5">
        
        {/* Header Section */}
        <div className="text-center mb-5">
          <Badge pill bg="light" text="dark" className="border px-3 py-2 mb-3 fw-normal shadow-sm">
            ◆ Frequently Asked Questions ◆
          </Badge>
          <h2 className="fw-bold display-5 mb-3" style={{ color: '#1a1a1a', letterSpacing: '-1px' }}>
            Wondering about something?<br /> Let's clear things up!
          </h2>
          <p className="text-secondary mx-auto px-3" style={{ maxWidth: '600px' }}>
            We've gathered all the important info right here. Explore our FAQs and find the answers you need.
          </p>
        </div>

        {/* Clean Accordion Section */}
        <div className="mx-auto" style={{ maxWidth: '850px' }}>
          <Accordion defaultActiveKey="0" className="custom-faq-accordion">
            {faqData.map((item) => (
              <Accordion.Item eventKey={item.id} key={item.id} className="border-0 mb-3 shadow-sm rounded-4 overflow-hidden">
                <Accordion.Header>
                  <span className="fw-bold faq-title" style={{ color: '#1a1a1a' }}>{item.q}</span>
                </Accordion.Header>
                <Accordion.Body className="text-secondary bg-white lh-lg">
                  {item.a}
                </Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </div>

      </Container>

      {/* Optimized CSS */}
      <style>{`
        /* Accordion Custom Styling */
        .custom-faq-accordion .accordion-button {
          background-color: #ffffff;
          padding: 1.5rem;
          font-size: 1.05rem;
          transition: all 0.3s ease;
        }

        /* Active state styling */
        .custom-faq-accordion .accordion-button:not(.collapsed) {
          background-color: #ffffff;
          color: #1a1a1a;
          box-shadow: none;
        }

        /* Focus border removal */
        .custom-faq-accordion .accordion-button:focus {
          box-shadow: none;
          border-color: rgba(0,0,0,.05);
        }

        .accordion-item {
          border-radius: 16px !important; /* Smooth rounded corners */
        }

        /* Desktop vs Mobile adjustments */
        .faq-title {
          font-size: clamp(0.95rem, 2vw, 1.1rem);
        }

        @media (max-width: 768px) {
          .display-5 { font-size: 1.8rem !important; }
          .custom-faq-accordion .accordion-button { padding: 1.2rem; }
          .py-5 { padding-top: 2rem !important; padding-bottom: 2rem !important; }
        }
      `}</style>
    </section>
  );
};

export default FAQSection;