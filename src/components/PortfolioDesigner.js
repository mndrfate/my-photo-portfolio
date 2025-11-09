import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { PortfolioStorage } from '../utils/storage';

function PortfolioDesigner() {
  const [currentPortfolio, setCurrentPortfolio] = useState(null);
  const [design, setDesign] = useState(null);

  // Загружаем активное портфолио
  useEffect(() => {
    const portfolio = PortfolioStorage.getActivePortfolio();
    setCurrentPortfolio(portfolio);
    setDesign(portfolio.design);
  }, []);

  const layouts = [
    { value: 'grid', name: 'Сетка' },
    { value: 'masonry', name: 'Масонри' },
    { value: 'carousel', name: 'Карусель' }
  ];

  const fonts = [
    { value: 'Arial', name: 'Arial' },
    { value: 'Georgia', name: 'Georgia' },
    { value: 'Helvetica', name: 'Helvetica' },
    { value: 'Times New Roman', name: 'Times New Roman' }
  ];

  const saveDesign = () => {
    if (!currentPortfolio || !design) return;
    
    PortfolioStorage.updatePortfolioDesign(currentPortfolio.id, design);
    const updatedPortfolio = PortfolioStorage.getActivePortfolio();
    setCurrentPortfolio(updatedPortfolio);
    
    alert('💾 Дизайн сохранен!');
  };

  const resetDesign = () => {
    if (window.confirm('Сбросить настройки дизайна?')) {
      const defaultDesign = {
        backgroundColor: '#ffffff',
        textColor: '#000000',
        layout: 'grid',
        fontFamily: 'Arial',
        title: currentPortfolio.name
      };
      setDesign(defaultDesign);
      PortfolioStorage.updatePortfolioDesign(currentPortfolio.id, defaultDesign);
    }
  };

  if (!currentPortfolio || !design) {
    return <Alert variant="warning">Загрузка...</Alert>;
  }

  return (
    <div>
      <Alert variant="success">
        🎨 Настройте внешний вид портфолио: <strong>{currentPortfolio.name}</strong>
      </Alert>

      <Row>
        <Col md={8}>
          <Card>
            <Card.Body>
              <Card.Title>Настройки дизайна</Card.Title>
              
              <Form.Group className="mb-3">
                <Form.Label>Название портфолио</Form.Label>
                <Form.Control 
                  type="text" 
                  value={design.title}
                  onChange={(e) => setDesign({...design, title: e.target.value})}
                  placeholder="Введите название"
                />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Цвет фона</Form.Label>
                    <Form.Control 
                      type="color" 
                      value={design.backgroundColor}
                      onChange={(e) => setDesign({...design, backgroundColor: e.target.value})}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Цвет текста</Form.Label>
                    <Form.Control 
                      type="color" 
                      value={design.textColor}
                      onChange={(e) => setDesign({...design, textColor: e.target.value})}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Расположение фото</Form.Label>
                <Form.Select 
                  value={design.layout}
                  onChange={(e) => setDesign({...design, layout: e.target.value})}
                >
                  {layouts.map(layout => (
                    <option key={layout.value} value={layout.value}>
                      {layout.name}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Шрифт</Form.Label>
                <Form.Select 
                  value={design.fontFamily}
                  onChange={(e) => setDesign({...design, fontFamily: e.target.value})}
                >
                  {fonts.map(font => (
                    <option key={font.value} value={font.value}>
                      {font.name}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Button variant="success" onClick={saveDesign} className="me-2">
                💾 Сохранить дизайн
              </Button>
              
              <Button variant="outline-secondary" onClick={resetDesign}>
                🔄 Сбросить
              </Button>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>Предпросмотр портфолио</Card.Title>
              <div style={{
                backgroundColor: design.backgroundColor,
                color: design.textColor,
                fontFamily: design.fontFamily,
                padding: '20px',
                borderRadius: '10px',
                minHeight: '300px',
                border: '2px dashed #ccc'
              }}>
                <h4>{design.title}</h4>
                <p>Стиль: {design.layout}</p>
                
                {/* Показываем реальные фото из портфолио */}
                {currentPortfolio.images.length > 0 ? (
                  <div style={{
                    display: design.layout === 'grid' ? 'grid' : 'block',
                    gridTemplateColumns: design.layout === 'grid' ? 'repeat(2, 1fr)' : 'none',
                    gap: '10px'
                  }}>
                    {currentPortfolio.images.slice(0, 4).map((image, index) => (
                      <img 
                        key={index}
                        src={image.preview} 
                        alt={image.name}
                        style={{
                          width: '100%',
                          height: '80px',
                          objectFit: 'cover',
                          borderRadius: '5px'
                        }}
                      />
                    ))}
                    {currentPortfolio.images.length > 4 && (
                      <div style={{
                        background: '#eee',
                        height: '80px',
                        borderRadius: '5px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px'
                      }}>
                        +{currentPortfolio.images.length - 4} еще
                      </div>
                    )}
                  </div>
                ) : (
                  <div style={{
                    background: '#f8f9fa',
                    padding: '20px',
                    textAlign: 'center',
                    borderRadius: '5px',
                    border: '1px dashed #ccc'
                  }}>
                    📷 Нет фото в портфолио
                    <br/>
                    <small>Загрузите фото во вкладке "Загрузка"</small>
                  </div>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default PortfolioDesigner;