import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { PortfolioStorage } from '../utils/storage';

function ViewerPage() {
  const { portfolioId } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    
    // Пытаемся найти портфолио в локальном хранилище
    const portfolios = PortfolioStorage.getPortfolios();
    const foundPortfolio = portfolios.find(p => p.id === portfolioId);
    
    if (foundPortfolio && foundPortfolio.images.length > 0) {
      setPortfolio(foundPortfolio);
    } else {
      // Если не нашли, показываем демо-портфолио
      setPortfolio(getDemoPortfolio(portfolioId));
    }
    
    setLoading(false);
  }, [portfolioId]);

  // Функция для демо-портфолио
  const getDemoPortfolio = (id) => {
    return {
      id: id,
      name: "Демо портфолио",
      design: {
        backgroundColor: '#ffffff',
        textColor: '#000000',
        layout: 'grid',
        fontFamily: 'Arial',
        title: 'Портфолио фотографа'
      },
      images: [
        {
          id: 1,
          preview: 'https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=Пример+работы+1',
          name: 'Пример работы 1'
        },
        {
          id: 2,
          preview: 'https://via.placeholder.com/400x300/50E3C2/FFFFFF?text=Пример+работы+2',
          name: 'Пример работы 2'
        },
        {
          id: 3,
          preview: 'https://via.placeholder.com/400x300/B8E986/FFFFFF?text=Пример+работы+3',
          name: 'Пример работы 3'
        }
      ]
    };
  };

  // Функция для скачивания фото
  const handleDownload = (imageSrc, title) => {
    const link = document.createElement('a');
    link.href = imageSrc;
    link.download = title;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Функция для импорта портфолио из файла
  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedPortfolio = JSON.parse(e.target.result);
        setPortfolio(importedPortfolio);
        alert('Портфолио успешно импортировано!');
      } catch (error) {
        alert('Ошибка при импорте файла: ' + error.message);
      }
    };
    reader.readAsText(file);
  };

  if (loading) {
    return (
      <Container className="mt-4">
        <Alert variant="info">Загрузка портфолио...</Alert>
      </Container>
    );
  }

  if (!portfolio) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">
          Портфолио не найдено
          <div className="mt-2">
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              style={{ display: 'none' }}
              id="import-file"
            />
            <Button 
              variant="primary" 
              onClick={() => document.getElementById('import-file').click()}
            >
              Импорт из файла
            </Button>
          </div>
        </Alert>
      </Container>
    );
  }

  return (
    <Container 
      className="mt-4"
      style={{
        backgroundColor: portfolio.design.backgroundColor,
        color: portfolio.design.textColor,
        fontFamily: portfolio.design.fontFamily,
        minHeight: '100vh',
        padding: '20px'
      }}
    >
      <Row>
        <Col>
          <div className="text-center mb-4">
            <h1>{portfolio.design.title}</h1>
            <p className="lead">Профессиональное портфолио</p>
          </div>
        </Col>
      </Row>

      {portfolio.images.length > 0 ? (
        <Row>
          {portfolio.images.map((image, index) => (
            <Col 
              key={image.id} 
              md={4} 
              className="mb-4"
            >
              <Card style={{ 
                border: 'none',
                background: 'rgba(255,255,255,0.9)'
              }}>
                <Card.Img 
                  variant="top" 
                  src={image.preview} 
                  style={{ 
                    height: '250px', 
                    objectFit: 'cover' 
                  }} 
                />
                <Card.Body>
                  <Card.Title style={{ color: '#000' }}>{image.name}</Card.Title>
                  <Button 
                    variant="primary"
                    onClick={() => handleDownload(image.preview, image.name)}
                  >
                    📥 Скачать
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <Alert variant="warning" className="text-center">
          📷 В этом портфолио пока нет фото
        </Alert>
      )}
      
      <div className="text-center mt-4">
        <small className="text-muted">
          Создано с помощью PhotoPortfolio | ID: {portfolio.id}
        </small>
      </div>
    </Container>
  );
}

export default ViewerPage;