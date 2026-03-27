// src/pages/AddTool.jsx
import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { Upload, Package, MapPin, IndianRupee, Tag } from 'lucide-react';
import { db } from '../services/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { uploadImageToCloudinary } from '../services/cloudinary';
import { useAuth } from '../context/AuthContext';
import AppNavbar from '../layout/Navbar';

const AddTool = () => {
  const { currentUser } = useAuth();
  const [formData, setFormData] = useState({ name: '', category: '', price: '', location: '', description: '' });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) return setMsg({ type: 'danger', text: 'Please upload an image!' });

    try {
      setLoading(true);
      // 1. Upload Image
      const imageUrl = await uploadImageToCloudinary(image);

      // 2. Save to Firestore
      await addDoc(collection(db, "tools"), {
        ...formData,
        imageUrl,
        ownerId: currentUser.uid,
        ownerEmail: currentUser.email,
        createdAt: new Date()
      });

      setMsg({ type: 'success', text: 'Tool listed successfully!' });
      setFormData({ name: '', category: '', price: '', location: '', description: '' });
    } catch (err) {
      setMsg({ type: 'danger', text: 'Error: ' + err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AppNavbar />
      <div className="bg-light py-5 min-vh-100">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <Card className="tool-card border-0 shadow-lg p-4">
                <h3 className="fw-bold mb-4 d-flex align-items-center gap-2">
                  <Package className="text-primary" /> List a New Tool
                </h3>
                {msg.text && <Alert variant={msg.type}>{msg.text}</Alert>}
                
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Label className="small fw-bold">Tool Name</Form.Label>
                      <Form.Control required placeholder="e.g. Bosch Power Drill" 
                        onChange={(e) => setFormData({...formData, name: e.target.value})} />
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Label className="small fw-bold">Category</Form.Label>
                      <Form.Select required onChange={(e) => setFormData({...formData, category: e.target.value})}>
                        <option value="">Select Category</option>
                        <option>Electronics</option>
                        <option>Home Improvement</option>
                        <option>Gardening</option>
                      </Form.Select>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Label className="small fw-bold">Price (per day)</Form.Label>
                      <InputGroup>
                        <InputGroup.Text><IndianRupee size={16}/></InputGroup.Text>
                        <Form.Control required placeholder="e.g. 200 or Free" 
                          onChange={(e) => setFormData({...formData, price: e.target.value})} />
                      </InputGroup>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Label className="small fw-bold">Location</Form.Label>
                      <InputGroup>
                        <InputGroup.Text><MapPin size={16}/></InputGroup.Text>
                        <Form.Control required placeholder="e.g. Jankipuram, Lucknow" 
                          onChange={(e) => setFormData({...formData, location: e.target.value})} />
                      </InputGroup>
                    </Col>
                  </Row>

                  <Form.Group className="mb-4 text-center p-5 border-dashed rounded-3 bg-white">
                    <Upload size={40} className="text-secondary mb-2" />
                    <Form.Control type="file" required onChange={(e) => setImage(e.target.files[0])} />
                    <p className="small text-muted mt-2">Upload tool image (JPG, PNG)</p>
                  </Form.Group>

                  <Button type="submit" className="btn-main w-100 py-3" disabled={loading}>
                    {loading ? 'Processing...' : 'List Tool Now'}
                  </Button>
                </Form>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default AddTool;