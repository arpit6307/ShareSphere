import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Box, Search, User, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const AppNavbar = () => {
  return (
    <Navbar expand="lg" sticky="top" className="navbar-custom">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold d-flex align-items-center gap-2">
          <Box size={28} color="#2563eb" />
          <span style={{ fontSize: '1.5rem', letterSpacing: '-1px' }}>ShareSphere</span>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center gap-3">
            <Nav.Link as={Link} to="/explore" className="d-flex align-items-center gap-1">
              <Search size={18} /> Explore
            </Nav.Link>
            <Nav.Link as={Link} to="/add-tool" className="d-flex align-items-center gap-1">
              <PlusCircle size={18} /> Rent a Tool
            </Nav.Link>
            <Button as={Link} to="/login" className="btn-main d-flex align-items-center gap-2">
              <User size={18} /> Login
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;