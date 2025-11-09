import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Card, ListGroup, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { PortfolioStorage } from '../utils/storage';

function Home() {
  const navigate = useNavigate();
  const [portfolios, setPortfolios] = useState([]);
  const [activePortfolio, setActivePortfolio] = useState(null);

  useEffect(() => {
    const allPortfolios = PortfolioStorage.getPortfolios();
    setPortfolios(allPortfolios);
    
    const active = PortfolioStorage.getActivePortfolio();
    setActivePortfolio(active);
  }, []);

  const handleGetStarted = () => {
    navigate('/author');
  };

  const createNewPortfolio = () => {
    const name = prompt('Введите название нового портфолио:');
    if (name) {
      const newPortfolio = PortfolioStorage.createPortfolio(name);
      PortfolioStorage.setActivePortfolio(newPortfolio.id);
      
      const updatedPortfolios = PortfolioStorage.getPortfolios();
      setPortfolios(updatedPortfolios);
      setActivePortfolio(newPortfolio);
      
      alert(`✅ Создано новое портфолио: "${name}"`);
    }
  };

  const switchPortfolio = (portfolioId) => {
    PortfolioStorage.setActivePortfolio(portfolioId);
    const updatedPortfolios = PortfolioStorage.getPortfolios();
    const active = PortfolioStorage.getActivePortfolio();
    
    setPortfolios(updatedPortfolios);
    setActivePortfolio(active);
  };

  return (
    <div className="fade-in">
      {/* Герой секция */}
      <section style={{ 
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        padding: '4rem 0',
        marginBottom: '3rem'
      }}>
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h1 style={{ 
                fontSize: '3rem', 
                fontWeight: 700,
                background: 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '1rem'
              }}>
                Создайте портфолио, которое впечатляет
              </h1>
              <p className="lead text-secondary mb-4" style={{ fontSize: '1.25rem' }}>
                Бесплатная платформа для фотографов и видеографов. 
                Покажите свои работы в профессиональном оформлении.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Button 
                  variant="primary" 
                  size="lg" 
                  onClick={handleGetStarted}
                  style={{ 
                    padding: '0.75rem 2rem',
                    fontSize: '1.1rem'
                  }}
                >
                  Создать портфолио
                </Button>
                <Button 
                  variant="outline-secondary" 
                  size="lg" 
                  onClick={createNewPortfolio}
                  style={{ 
                    padding: '0.75rem 2rem',
                    fontSize: '1.1rem'
                  }}
                >
                  Новое портфолио
                </Button>
              </div>
            </Col>
            <Col lg={6} className="text-center">
              <div style={{
                background: 'white',
                borderRadius: 'var(--border-radius)',
                padding: '2rem',
                boxShadow: 'var(--shadow-lg)',
                display: 'inline-block'
              }}>
                <img 
                  src="https://via.placeholder.com/400x300/2563eb/ffffff?text=Пример+Портфолио" 
                  alt="Пример портфолио"
                  style={{
                    borderRadius: 'var(--border-radius)',
                    width: '100%',
                    maxWidth: '400px',
                    boxShadow: 'var(--shadow-md)'
                  }}
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <Container>
        {/* Список портфолио */}
        {portfolios.length > 0 && (
          <Row className="mb-5 fade-in">
            <Col lg={8} className="mx-auto">
              <Card>
                <Card.Header className="bg-white border-bottom">
                  <div className="d-flex justify-content-between align-items-center">
                    <h4 className="mb-0">📁 Ваши портфолио</h4>
                    <span className="badge bg-primary">{portfolios.length}</span>
                  </div>
                </Card.Header>
                <ListGroup variant="flush">
                  {portfolios.map(portfolio => (
                    <ListGroup.Item 
                      key={portfolio.id}
                      action
                      active={portfolio.isActive}
                      onClick={() => switchPortfolio(portfolio.id)}
                      style={{ 
                        cursor: 'pointer',
                        border: 'none',
                        padding: '1.25rem 1.5rem',
                        transition: 'var(--transition)'
                      }}
                      className="d-flex justify-content-between align-items-center"
                    >
                      <div>
                        <h6 className="mb-1">{portfolio.name}</h6>
                        <small className="text-muted">
                          {portfolio.images.length} фото • 
                          Создано {new Date(portfolio.createdAt).toLocaleDateString()}
                        </small>
                      </div>
                      {portfolio.isActive && (
                        <span className="badge bg-primary">Активно</span>
                      )}
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card>
            </Col>
          </Row>
        )}

        {/* Особенности */}
        <Row className="mt-5">
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center border-0">
              <Card.Body className="p-4">
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem'
                }}>
                  <span style={{ fontSize: '1.5rem', color: 'white' }}>🖼️</span>
                </div>
                <Card.Title>Загружайте работы</Card.Title>
                <Card.Text className="text-muted">
                  Покажите свои лучшие фото в высоком качестве. 
                  Поддержка всех популярных форматов.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center border-0">
              <Card.Body className="p-4">
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem'
                }}>
                  <span style={{ fontSize: '1.5rem', color: 'white' }}>🎨</span>
                </div>
                <Card.Title>Настраивайте дизайн</Card.Title>
                <Card.Text className="text-muted">
                  Создайте уникальное оформление. Выбирайте цвета, шрифты и расположение элементов.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center border-0">
              <Card.Body className="p-4">
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem'
                }}>
                  <span style={{ fontSize: '1.5rem', color: 'white' }}>📱</span>
                </div>
                <Card.Title>Делитесь с клиентами</Card.Title>
                <Card.Text className="text-muted">
                  Генерируйте QR-коды и ссылки. Клиенты увидят ваши работы на любом устройстве.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {activePortfolio && (
          <Alert variant="info" className="mt-4 fade-in" style={{ 
            background: 'rgba(37, 99, 235, 0.05)',
            border: '1px solid rgba(37, 99, 235, 0.1)',
            color: 'var(--text-primary)'
          }}>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <strong>🎯 Активное портфолио:</strong> {activePortfolio.name} • 
                Фото: <strong>{activePortfolio.images.length}</strong>
              </div>
              <Button 
                variant="primary" 
                size="sm"
                onClick={handleGetStarted}
              >
                Перейти к редактированию →
              </Button>
            </div>
          </Alert>
        )}
      </Container>
    </div>
  );
}

export default Home;