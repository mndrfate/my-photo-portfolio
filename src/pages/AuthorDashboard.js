import React, { useState } from 'react';
import { Container, Row, Col, Nav, Card, Alert } from 'react-bootstrap';
import UploadForm from '../components/UploadForm';
import QRGenerator from '../components/QRGenerator';
import PortfolioDesigner from '../components/PortfolioDesigner';

function AuthorDashboard() {
  const [activeTab, setActiveTab] = useState('upload');
  const [portfolioUrl] = useState(`${window.location.origin}/portfolio/user123`);

  const renderTabContent = () => {
    switch(activeTab) {
      case 'upload':
        return <UploadForm />;
      case 'design':
        return <PortfolioDesigner />;
      case 'qr':
        return <QRGenerator portfolioUrl={portfolioUrl} />;
      default:
        return <UploadForm />;
    }
  };

  return (
    <Container className="mt-4">
      <Row>
        <Col>
          <Alert variant="info">
            🎉 Добро пожаловать в личный кабинет! Создайте свое уникальное портфолио.
          </Alert>
          
          <h2>👨‍💻 Мое портфолио</h2>
          
          {/* Навигация вкладок */}
          <Card className="mt-3">
            <Card.Header>
              <Nav variant="tabs" activeKey={activeTab}>
                <Nav.Item>
                  <Nav.Link 
                    eventKey="upload" 
                    onClick={() => setActiveTab('upload')}
                    style={{ cursor: 'pointer' }}
                  >
                    📁 Загрузка фото
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link 
                    eventKey="design" 
                    onClick={() => setActiveTab('design')}
                    style={{ cursor: 'pointer' }}
                  >
                    🎨 Дизайн
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link 
                    eventKey="qr" 
                    onClick={() => setActiveTab('qr')}
                    style={{ cursor: 'pointer' }}
                  >
                    📱 Поделиться
                  </Nav.Link>
                </Nav.Item>
              </Nav>
            </Card.Header>
            <Card.Body>
              {renderTabContent()}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default AuthorDashboard;