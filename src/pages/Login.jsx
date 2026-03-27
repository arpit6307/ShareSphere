import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { LogIn, Mail, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AppNavbar from '../layout/Navbar';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to log in. Please check your credentials.');
    }
    setLoading(false);
  }

  return (
    <>
      <AppNavbar />
      <div className="hero-gradient min-vh-100 d-flex align-items-center py-5">
        <Container>
          <Row className="justify-content-center">
            <Col md={6} lg={4}>
              <Card className="tool-card border-0 shadow-lg p-4">
                <Card.Body>
                  <div className="text-center mb-4">
                    <div className="icon-box bg-primary text-white d-inline-flex p-3 rounded-circle mb-3">
                      <LogIn size={28} />
                    </div>
                    <h3 className="fw-bold">Welcome Back</h3>
                    <p className="text-secondary small">ShareSphere mein aapka swagat hai</p>
                  </div>

                  {error && <Alert variant="danger">{error}</Alert>}

                  <Form onSubmit={handleSubmit}>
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

                    <Form.Group className="mb-4">
                      <Form.Label className="small fw-semibold">Password</Form.Label>
                      <div className="input-group border rounded-3 p-1">
                        <span className="input-group-text bg-transparent border-0"><Lock size={18} /></span>
                        <Form.Control 
                          type="password" 
                          placeholder="••••••••" 
                          className="border-0 shadow-none"
                          onChange={(e) => setPassword(e.target.value)}
                          required 
                        />
                      </div>
                    </Form.Group>

                    <Button disabled={loading} type="submit" className="btn-main w-100 py-3 mb-3">
                      {loading ? 'Logging in...' : 'Login'}
                    </Button>
                  </Form>

                  <div className="text-center mt-3">
                    <span className="small text-secondary">Account nahi hai? </span>
                    <Link to="/signup" className="small fw-bold text-primary text-decoration-none">Create Account</Link>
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

export default Login;