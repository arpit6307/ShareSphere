// src/components/Home/Hero.jsx
import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { ArrowRight, Drill } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="hero-gradient section-padding">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="text-center text-lg-start mb-5 mb-lg-0">
            <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-light border mb-3 text-primary fw-medium" style={{ fontSize: '0.9rem' }}>
                <Drill size={16}/> Peer-to-Peer Tool Sharing
            </div>
            <h1 className="display-4 fw-bold text-dark mb-4" style={{ letterSpacing: '-2px', lineHeight: '1.2' }}>
              Padosiyon se Tools udhaar lein, ya apne <span className="text-primary">rent par dein!</span>
            </h1>
            <p className="lead text-secondary mb-5" style={{ fontSize: '1.1rem' }}>
              ShareSphere ek safe aur trusted platform hai jahan aap mehenge tools saste mein rent kar sakte hain aur apne unused tools se kama sakte hain.
            </p>
            <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
              <Button as={Link} to="/explore" className="btn-main d-flex align-items-center gap-2">
                Tools Dekhein <ArrowRight size={20} />
              </Button>
              <Button as={Link} to="/add-tool" variant="link" className="text-primary fw-semibold text-decoration-none">
                Apna Tool List Karein
              </Button>
            </div>
          </Col>
          <Col lg={6} className="text-center">
             {/* Yahan hum ek achhi placeholder image ya illustration use karenge baad mein */}
            <img 
              src="https://cdni.iconscout.com/illustration/premium/thumb/construction-tools-illustration-download-in-svg-png-gif-formats-6188219-5096350.png" 
              alt="Sharing Tools" 
              className="img-fluid" 
              style={{ maxHeight: '450px' }}
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Hero;