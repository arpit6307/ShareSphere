// src/layout/Footer.jsx
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Box, Twitter, Linkedin, Github } from 'lucide-react'; // Spelling fixed
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="mt-5" style={{ backgroundColor: '#1e293b', color: '#f1f5f9', padding: '60px 0' }}>
      <Container>
        <Row className="g-5">
          <Col lg={4}>
            <div className="fw-bold d-flex align-items-center gap-2 mb-3 text-white">
              <Box size={28} color="#2563eb" />
              <span style={{ fontSize: '1.5rem', letterSpacing: '-1px' }}>ShareSphere</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#94a3b8' }}>
              Own Less, Access More. Padosiyon ke saath mil kar resource share karein.
            </p>
          </Col>
          <Col lg={8}>
            <Row>
              <Col md={4} className="mb-4 mb-md-0">
                <h6 className="fw-bold text-white mb-3">Quick Links</h6>
                <ul className="list-unstyled d-flex flex-column gap-2" style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>
                  <li><Link to="/explore" className="text-decoration-none text-reset">Explore Tools</Link></li>
                  <li><Link to="/add-tool" className="text-decoration-none text-reset">Rent a Tool</Link></li>
                </ul>
              </Col>
              <Col md={4}>
                <h6 className="fw-bold text-white mb-3">Follow Us</h6>
                <div className="d-flex gap-3" style={{ color: '#cbd5e1' }}>
                  {/* Agar 'Github' error de raha hai, toh ise temporarily remove karke check karein */}
                  <Github size={22} style={{ cursor: 'pointer' }} />
                  <Twitter size={22} style={{ cursor: 'pointer' }} />
                  <Linkedin size={22} style={{ cursor: 'pointer' }} />
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
        <hr style={{ borderColor: '#334155' }} className="my-5"/>
        <div className="text-center" style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
          &copy; {new Date().getFullYear()} ShareSphere.
        </div>
      </Container>
    </footer>
  );
};