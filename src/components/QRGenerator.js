import React, { useState, useEffect } from 'react';
import { Card, Button, Form, InputGroup, Alert, Row, Col } from 'react-bootstrap';
import { QRCodeSVG } from 'qrcode.react';
import { PortfolioStorage } from '../utils/storage';

function QRGenerator() {
  const [currentPortfolio, setCurrentPortfolio] = useState(null);
  const [portfolioUrl, setPortfolioUrl] = useState('');

  useEffect(() => {
    const portfolio = PortfolioStorage.getActivePortfolio();
    setCurrentPortfolio(portfolio);
    
    if (portfolio) {
      // Используем только ID портфолио в URL
      const url = `${window.location.origin}/portfolio/${portfolio.id}`;
      setPortfolioUrl(url);
    }
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(portfolioUrl);
    alert('Ссылка скопирована в буфер обмена!');
  };

  // Функция для экспорта портфолио в файл
  const exportPortfolio = () => {
    if (!currentPortfolio) return;
    
    const dataStr = JSON.stringify(currentPortfolio, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `portfolio-${currentPortfolio.id}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  if (!currentPortfolio) {
    return <Alert variant="warning">Загрузка...</Alert>;
  }

  return (
    <div>
      <Alert variant="info">
        📱 Поделитесь портфолио: <strong>{currentPortfolio.name}</strong>
        {currentPortfolio.images.length > 0 ? (
          <span> | Фото: {currentPortfolio.images.length} шт.</span>
        ) : (
          <span style={{color: 'red'}}> | ВНИМАНИЕ: нет фото в портфолио!</span>
        )}
      </Alert>

      <Row>
        <Col md={6}>
          <Card>
            <Card.Body className="text-center">
              <Card.Title>QR-код портфолио</Card.Title>
              
              {currentPortfolio.images.length > 0 ? (
                <>
                  <div style={{ padding: '20px', background: 'white', borderRadius: '10px' }}>
                    <QRCodeSVG 
                      value={portfolioUrl} 
                      size={200}
                      level="H"
                      includeMargin={true}
                    />
                  </div>
                  
                  <div className="mt-3">
                    <small className="text-muted">
                      Отсканируйте для просмотра портфолио
                    </small>
                  </div>
                  
                  <Button 
                    variant="outline-primary" 
                    className="mt-3"
                    onClick={() => {
                      const svg = document.querySelector('svg');
                      const svgData = new XMLSerializer().serializeToString(svg);
                      const blob = new Blob([svgData], { type: 'image/svg+xml' });
                      const url = URL.createObjectURL(blob);
                      const link = document.createElement('a');
                      link.href = url;
                      link.download = `portfolio-${currentPortfolio.name}-qr.svg`;
                      link.click();
                    }}
                  >
                    📥 Скачать QR-код
                  </Button>
                </>
              ) : (
                <Alert variant="warning" className="mt-3">
                  ⚠️ Добавьте фото в портфолио, чтобы создать QR-код
                </Alert>
              )}
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>Поделиться портфолио</Card.Title>
              
              <Form.Group className="mb-3">
                <Form.Label>Прямая ссылка на портфолио:</Form.Label>
                <InputGroup>
                  <Form.Control 
                    type="text" 
                    value={portfolioUrl} 
                    readOnly 
                  />
                  <Button 
                    variant="outline-secondary"
                    onClick={copyToClipboard}
                    disabled={currentPortfolio.images.length === 0}
                  >
                    📋 Копировать
                  </Button>
                </InputGroup>
              </Form.Group>

              <Alert variant="warning" className="mt-3">
                <strong>Важно:</strong> Портфолио будет доступно только на этом устройстве и в этом браузере.
                Для публикации в интернете нужно настроить серверную часть.
              </Alert>

              <div className="mt-4">
                <h6>Альтернативные способы поделиться:</h6>
                <Button 
                  variant="outline-info" 
                  className="me-2 mb-2"
                  onClick={exportPortfolio}
                >
                  📁 Экспорт в JSON
                </Button>
                <small className="d-block text-muted">
                  Вы можете отправить файл портфолио другим людям
                </small>
              </div>

              <div className="mt-4">
                <h6>Информация о портфолио:</h6>
                <ul>
                  <li>Название: {currentPortfolio.name}</li>
                  <li>Фото: {currentPortfolio.images.length} шт.</li>
                  <li>ID: {currentPortfolio.id}</li>
                  <li>Создано: {new Date(currentPortfolio.createdAt).toLocaleDateString()}</li>
                </ul>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default QRGenerator;