import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, InputGroup, Badge, Card, Button, Spinner } from 'react-bootstrap';
import { Search, MapPin, Star, Filter, PackageOpen, LayoutGrid, List } from 'lucide-react';
import { db } from '../services/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import AppNavbar from '../layout/Navbar';
import { Footer } from '../layout/Footer';

const Explore = () => {
  const [tools, setTools] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  // Firestore se real-time data fetch karna
  useEffect(() => {
    const fetchTools = async () => {
      try {
        const q = query(collection(db, "tools"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        const toolsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setTools(toolsData);
      } catch (error) {
        console.error("Error fetching tools:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTools();
  }, []);

  // Filter & Search Logic
  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tool.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Electronics', 'Home Improvement', 'Gardening', 'Maintenance'];

  return (
    <>
      <AppNavbar />
      <div className="bg-light py-5 min-vh-100">
        <Container>
          {/* Header Section */}
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-2" style={{ letterSpacing: '-1.5px', fontSize: '2.5rem' }}>
              Find Your <span className="text-primary">Next Tool</span>
            </h2>
            <p className="text-secondary mx-auto mb-4" style={{ maxWidth: '600px' }}>
              Apne padosiyon se mehenge tools saste mein rent par lein aur paise bachayein.
            </p>
            
            {/* Professional Search Bar */}
            <Row className="justify-content-center">
              <Col md={8} lg={6}>
                <InputGroup className="shadow-lg border-0 rounded-4 overflow-hidden bg-white p-1">
                  <InputGroup.Text className="bg-white border-0 ps-3">
                    <Search size={22} className="text-muted" />
                  </InputGroup.Text>
                  <Form.Control
                    placeholder="Drill machine, Camera, Ladder..."
                    className="py-3 border-0 shadow-none fs-5"
                    style={{ outline: 'none' }}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Button className="btn-main px-4 rounded-3 m-1 d-flex align-items-center gap-2">
                    Search
                  </Button>
                </InputGroup>
              </Col>
            </Row>
          </div>

          <Row className="g-4">
            {/* Sidebar Filters */}
            <Col lg={3}>
              <div className="bg-white p-4 rounded-4 shadow-sm border sticky-top" style={{ top: '100px' }}>
                <h6 className="fw-bold mb-4 d-flex align-items-center gap-2">
                  <Filter size={18} className="text-primary" /> Browse Categories
                </h6>
                <div className="d-flex flex-column gap-2">
                  {categories.map((cat) => (
                    <Button 
                      key={cat}
                      variant={activeCategory === cat ? 'primary' : 'light'}
                      className={`text-start border-0 py-2 px-3 rounded-3 fw-medium ${activeCategory === cat ? 'shadow-sm' : 'text-secondary'}`}
                      onClick={() => setActiveCategory(cat)}
                    >
                      {cat}
                    </Button>
                  ))}
                </div>
              </div>
            </Col>

            {/* Main Tools Grid */}
            <Col lg={9}>
              {loading ? (
                <div className="text-center py-5">
                  <Spinner animation="grow" variant="primary" />
                  <p className="mt-3 fw-medium text-secondary">Looking for available tools...</p>
                </div>
              ) : (
                <Row className="g-4">
                  {filteredTools.length > 0 ? (
                    filteredTools.map((tool) => (
                      <Col key={tool.id} md={6} xl={4}>
                        <Card className="tool-card border-0 h-100 shadow-sm overflow-hidden">
                          <div className="position-relative">
                            <Card.Img 
                              variant="top" 
                              src={tool.imageUrl || 'https://placehold.co/600x400?text=Tool+Image'} 
                              style={{ height: '230px', objectFit: 'cover' }} 
                            />
                            <Badge 
                              bg={tool.price.toLowerCase() === 'free' ? 'success' : 'primary'} 
                              className="position-absolute top-0 end-0 m-3 p-2 px-3 shadow-sm border-0 fw-bold"
                            >
                              {tool.price.toLowerCase() === 'free' ? 'FREE' : `₹${tool.price}/day`}
                            </Badge>
                          </div>
                          
                          <Card.Body className="d-flex flex-column p-4">
                            <div className="d-flex justify-content-between align-items-center mb-2">
                               <small className="text-primary fw-bold text-uppercase" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>
                                 {tool.category}
                               </small>
                               <div className="d-flex align-items-center gap-1 small fw-bold text-warning bg-warning bg-opacity-10 px-2 py-1 rounded">
                                 <Star size={14} className="fill-warning" /> 4.9
                               </div>
                            </div>
                            
                            <Card.Title className="fw-bold mb-3 text-dark fs-5 text-truncate">
                              {tool.name}
                            </Card.Title>
                            
                            <div className="d-flex align-items-center gap-2 text-secondary small mb-4">
                              <MapPin size={16} className="text-danger" /> 
                              <span className="text-truncate">{tool.location}</span>
                            </div>
                            
                            <Button 
                              as={Link} 
                              to={`/tool/${tool.id}`}
                              variant="outline-primary" 
                              className="mt-auto fw-bold rounded-3 py-2 border-2 hover-white d-flex align-items-center justify-content-center gap-2"
                            >
                              View Details
                            </Button>
                          </Card.Body>
                        </Card>
                      </Col>
                    ))
                  ) : (
                    <Col xs={12} className="text-center py-5 bg-white rounded-4 shadow-sm border">
                      <PackageOpen size={64} className="text-muted mb-3 opacity-50" />
                      <h4 className="fw-bold text-dark">No Tools Found!</h4>
                      <p className="text-secondary">Humne bahut dhunda par "{searchTerm}" nahi mila. Kuch aur search karke dekhein?</p>
                      <Button variant="primary" className="mt-3 rounded-pill px-4" onClick={() => {setSearchTerm(''); setActiveCategory('All');}}>
                        Clear All Filters
                      </Button>
                    </Col>
                  )}
                </Row>
              )}
            </Col>
          </Row>
        </Container>
      </div>
      <Footer />
    </>
  );
};

export default Explore;