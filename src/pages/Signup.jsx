// src/pages/Signup.jsx
import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { UserPlus, Mail, Lock, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AppNavbar from '../layout/Navbar';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { signup } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    // Validation
    if (password !== confirmPassword) {
      return setError('Passwords do not match');
    }

    try {
      setError('');
      setLoading(true);
      await signup(email, password);
      // Signup success ke baad seedha dashboard par redirect karein
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to create an account. ' + err.message);
    }
    setLoading(false);
  }

  return (
    <>
      <AppNavbar />
      <div className="hero-gradient min-vh-100 d-flex align-items-center py-5">
        <Container>
          <Row className="justify-content-center">
            <Col md={8} lg={5}>
              <Card className="tool-card border-0 shadow-lg p-4">
                <Card.Body>
                  <div className="text-center mb-4">
                    <div className="icon-box bg-accent text-white d-inline-flex p-3 rounded-circle mb-3">
                      <UserPlus size={28} />
                    </div>
                    <h3 className="fw-bold">Naya Account Banayein</h3>
                    <p className="text-secondary small">ShareSphere community ka hissa banein</p>
                  </div>

                  {error && <Alert variant="danger">{error}</Alert>}

                  <Form onSubmit={handleSubmit}>
                    {/* Placeholder for Name Field - Future enhancement */}
                    <Form.Group className="mb-3">
                      <Form.Label className="small fw-semibold">Full Name</Form.Label>
                      <div className="input-group border rounded-3 p-1">
                        <span className="input-group-text bg-transparent border-0"><User size={18} /></span>
                        <Form.Control 
                          type="text" 
                          placeholder="Your Name" 
                          className="border-0 shadow-none"
                          required 
                        />
                      </div>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label className="small fw-semibold">Email Address</Form.Label>
                      <div className="input-group border rounded-3 p-1">
                        <span className="input-group-text bg-transparent border-0"><Mail size={18} /></span>
                        <Form.Control 
                          type="email" 
                          placeholder="name@example.com" 
                          className="border-0 shadow-none"
                          onChange={(e) => setEmail(e.target.value)}
                          required 
                        />
                      </div>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label className="small fw-semibold">Password</Form.Label>
                      <div className="input-group border rounded-3 p-1">
                        <span className="input-group-text bg-transparent border-0"><Lock size={18} /></span>
                        <Form.Control 
                              type="password" 
                              placeholder="Min. 8 characters" 
                              className="border-0 shadow-none"
                              minLength={8}
                              onChange={(e) => setPassword(e.target.value)}
                              required 
                        />
                      </div>
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label className="small fw-semibold">Confirm Password</Form.Label>
                      <div className="input-group border rounded-3 p-1">
                        <span className="input-group-text bg-transparent border-0"><Lock size={18} /></span>
                        <Form.Control 
                          type="password" 
                          placeholder="Re-type password" 
                          className="border-0 shadow-none"
                          minLength={8}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          required 
                        />
                      </div>
                    </Form.Group>

                    <Button disabled={loading} type="submit" className="btn-main w-100 py-3 mb-3">
                      {loading ? 'Creating Account...' : 'Get Started'}
                    </Button>
                  </Form>

                  <div className="text-center mt-3">
                    <span className="small text-secondary">Pehle se account hai? </span>
                    <Link to="/login" className="small fw-bold text-primary text-decoration-none">Login Here</Link>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Signup;