// src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Spinner } from 'react-bootstrap';
import { LayoutDashboard, ShoppingBag, LogOut, Trash2 } from 'lucide-react';
import { db } from '../services/firebase';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import AppNavbar from '../layout/Navbar';
import { Footer } from '../layout/Footer';

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const [myTools, setMyTools] = useState([]);
  const [loading, setLoading] = useState(true);

  // User ke apne tools fetch karne ka function
  const fetchMyTools = async () => {
    try {
      const q = query(collection(db, "tools"), where("ownerId", "==", currentUser.uid));
      const querySnapshot = await getDocs(q);
      const toolsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMyTools(toolsData);
    } catch (error) {
      console.error("Error fetching tools:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyTools();
  }, [currentUser]);

  const handleDelete = async (id) => {
    if(window.confirm("Kya aap is tool ko delete karna chahte hain?")) {
      await deleteDoc(doc(db, "tools", id));
      fetchMyTools(); // Refresh list
    }
  };

  return (
    <>
      <AppNavbar />
      <div className="bg-light py-5 min-vh-100">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-5">
            <div>
              <h2 className="fw-bold mb-1">Ram Ram, {currentUser.email.split('@')[0]}!</h2>
              <p className="text-secondary">Yahan aap apne listed tools manage kar sakte hain.</p>
            </div>
            <Button variant="outline-danger" onClick={logout} className="d-flex align-items-center gap-2 rounded-3">
              <LogOut size={18} /> Logout
            </Button>
          </div>

          <Row>
            {/* Stats Summary */}
            <Col lg={4} className="mb-4">
              <Card className="border-0 shadow-sm p-4 text-center rounded-4">
                <div className="icon-box bg-primary text-white d-inline-flex p-3 rounded-circle mx-auto mb-3">
                  <ShoppingBag size={24} />
                </div>
                <h4 className="fw-bold">{myTools.length}</h4>
                <p className="text-secondary small mb-0">Total Tools Listed</p>
              </Card>
            </Col>

            {/* Listings Table/Cards */}
            <Col lg={8}>
              <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
                <Card.Header className="bg-white py-3 border-0">
                  <h6 className="fw-bold mb-0">My Tool Listings</h6>
                </Card.Header>
                <Card.Body className="p-0">
                  {loading ? (
                    <div className="text-center p-5"><Spinner animation="border" variant="primary" /></div>
                  ) : myTools.length === 0 ? (
                    <div className="text-center p-5 text-muted">Aapne abhi koi tool add nahi kiya hai.</div>
                  ) : (
                    <div className="table-responsive">
                      <table className="table mb-0 align-middle">
                        <thead className="bg-light">
                          <tr>
                            <th className="ps-4">Tool</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th className="text-center">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {myTools.map((tool) => (
                            <tr key={tool.id}>
                              <td className="ps-4">
                                <div className="d-flex align-items-center gap-3">
                                  <img src={tool.imageUrl} alt="" className="rounded-3" style={{width: '45px', height: '45px', objectFit: 'cover'}} />
                                  <span className="fw-semibold">{tool.name}</span>
                                </div>
                              </td>
                              <td><Badge bg="info" className="text-dark">{tool.category}</Badge></td>
                              <td>₹{tool.price}/day</td>
                              <td className="text-center">
                                <Button variant="link" className="text-danger" onClick={() => handleDelete(tool.id)}>
                                  <Trash2 size={18} />
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
      <Footer />
    </>
  );
};

export default Dashboard;