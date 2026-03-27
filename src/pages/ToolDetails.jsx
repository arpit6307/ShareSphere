// src/pages/ToolDetails.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Badge, Button, Spinner, Card } from 'react-bootstrap';
import { MapPin, Tag, Mail, ArrowLeft, ShieldCheck, Clock } from 'lucide-react';
import { db } from '../services/firebase';
import { doc, getDoc } from 'firebase/firestore';
import AppNavbar from '../layout/Navbar';
import { Footer } from '../layout/Footer';

const ToolDetails = () => {
  const { id } = useParams();
  const [tool, setTool] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchToolDetails = async () => {
      try {
        const docRef = doc(db, "tools", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setTool(docSnap.data());
        }
      } catch (error) {
        console.error("Error fetching tool details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchToolDetails();
  }, [id]);

  if (loading) return (
    <div className="vh-100 d-flex justify-content-center align-items-center">
      <Spinner animation="border" variant="primary" />
    </div>
  );

  if (!tool) return <div className="text-center py-5">Tool nahi mila!</div>;

  return (
    <>
      <AppNavbar />
      <div className="bg-white py-5 min-vh-100">
        <Container>
          <Link to="/explore" className="text-decoration-none text-secondary d-flex align-items-center gap-2 mb-4">
            <ArrowLeft size={18} /> Back to Explore
          </Link>

          <Row className="g-5">
            {/* Left: Image Section */}
            <Col lg={7}>
              <div className="rounded-4 overflow-hidden shadow-sm border">
                <img src={tool.imageUrl} alt={tool.name} className="img-fluid w-100" style={{maxHeight: '500px', objectFit: 'cover'}} />
              </div>
            </Col>

            {/* Right: Info Section */}
            <Col lg={5}>
              <Badge bg="primary" className="mb-2 px-3 py-2 text-uppercase">{tool.category}</Badge>
              <h1 className="fw-bold mb-3" style={{letterSpacing: '-1px'}}>{tool.name}</h1>
              
              <div className="d-flex align-items-center gap-2 mb-4 text-secondary">
                <MapPin size={18} className="text-primary" />
                <span>{tool.location}</span>
              </div>

              <div className="p-4 bg-light rounded-4 mb-4 border">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <small className="text-secondary d-block">Rental Price</small>
                    <h2 className="fw-bold text-primary mb-0">
                      {tool.price.toLowerCase() === 'free' ? 'FREE' : `₹${tool.price}`} 
                      <small className="text-muted fw-normal" style={{fontSize: '1rem'}}> /day</small>
                    </h2>
                  </div>
                  <Badge bg="success" className="p-2 px-3">Available Now</Badge>
                </div>
              </div>

              <h6 className="fw-bold mb-3">About this tool</h6>
              <p className="text-secondary mb-5 leading-relaxed">
                {tool.description || "Is tool ke baare mein koi detailed description nahi di gayi hai, lekin yeh bilkul working condition mein hai."}
              </p>

              <div className="d-grid gap-3">
                <Button 
                  href={`mailto:${tool.ownerEmail}?subject=Inquiry for ${tool.name} on ShareSphere`}
                  className="btn-main py-3 d-flex align-items-center justify-content-center gap-2"
                >
                  <Mail size={20} /> Contact Owner via Email
                </Button>
                
                <div className="d-flex justify-content-center gap-4 mt-2">
                  <small className="text-muted d-flex align-items-center gap-1"><ShieldCheck size={14}/> Verified Lister</small>
                  <small className="text-muted d-flex align-items-center gap-1"><Clock size={14}/> Listed 2 days ago</small>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
      <Footer />
    </>
  );
};

export default ToolDetails;