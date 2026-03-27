// src/components/Home/Features.jsx
import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { MapPin, ShieldCheck, DollarSign } from 'lucide-react';

const featureList = [
  {
    icon: <MapPin size={32} className="text-primary" />,
    title: "Local Community",
    description: "Apne hi pados mein, 5km ke andar tools dhundhein."
  },
  {
    icon: <ShieldCheck size={32} className="text-primary" />,
    title: "Verified Users",
    description: "Hum profile verification ensure karte hain safe transactions ke liye."
  },
  {
    icon: <DollarSign size={32} className="text-primary" />,
    title: "Extra Income",
    description: "Apne unused tools rent par dekar paise kamana shuru karein."
  }
];

const Features = () => {
  return (
    <div className="section-padding bg-light">
      <Container>
        <div className="text-center mb-5">
          <h2 className="fw-bold text-dark mb-3" style={{ letterSpacing: '-1px' }}>Kyu ShareSphere Use Karein?</h2>
          <p className="text-secondary mx-auto" style={{ maxWidth: '600px' }}>
            Mehenge tools khareedne ki koi zarurat nahi jab aap apne padosiyon se help le sakte hain.
          </p>
        </div>
        <Row className="g-4">
          {featureList.map((feature, index) => (
            <Col key={index} md={4}>
              <Card className="h-100 tool-card p-3">
                <Card.Body>
                  <div className="icon-box rounded-3 bg-white border d-inline-flex p-3 mb-4 shadow-sm">
                    {feature.icon}
                  </div>
                  <Card.Title className="fw-bold mb-3">{feature.title}</Card.Title>
                  <Card.Text className="text-secondary">
                    {feature.description}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Features;