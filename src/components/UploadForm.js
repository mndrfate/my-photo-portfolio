import React, { useState, useEffect } from 'react';
import { Form, Button, Alert, Row, Col, Card } from 'react-bootstrap';
import { PortfolioStorage } from '../utils/storage';

function UploadForm() {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [currentPortfolio, setCurrentPortfolio] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    const portfolio = PortfolioStorage.getActivePortfolio();
    setCurrentPortfolio(portfolio);
  }, []);

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles(droppedFiles);
  };

  const handleUpload = async () => {
    if (!currentPortfolio || files.length === 0) return;
    
    setUploading(true);
    
    const imageObjects = files.map(file => ({
      id: Date.now() + Math.random(),
      file: file.name,
      preview: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
      type: file.type,
      uploadDate: new Date().toLocaleDateString('ru-RU')
    }));

    PortfolioStorage.addImagesToPortfolio(currentPortfolio.id, imageObjects);
    
    const updatedPortfolio = PortfolioStorage.getActivePortfolio();
    setCurrentPortfolio(updatedPortfolio);
    
    setUploading(false);
    setFiles([]);
  };

  const removeImage = (index) => {
    PortfolioStorage.removeImageFromPortfolio(currentPortfolio.id, index);
    const updatedPortfolio = PortfolioStorage.getActivePortfolio();
    setCurrentPortfolio(updatedPortfolio);
  };

  const clearAllImages = () => {
    if (window.confirm('Удалить все фото из этого портфолио?')) {
      PortfolioStorage.clearPortfolioImages(currentPortfolio.id);
      const updatedPortfolio = PortfolioStorage.getActivePortfolio();
      setCurrentPortfolio(updatedPortfolio);
    }
  };

  if (!currentPortfolio) {
    return <Alert variant="warning">Загрузка...</Alert>;
  }

  return (
    <div className="fade-in">
      <Alert variant="info" style={{ 
        background: 'rgba(37, 99, 235, 0.05)',
        border: '1px solid rgba(37, 99, 235, 0.1)',
        color: 'var(--text-primary)'
      }}>
        <strong>💾 Портфолио:</strong> {currentPortfolio.name} • 
        <strong> Фото:</strong> {currentPortfolio.images.length} шт.
      </Alert>

      <Card>
        <Card.Body>
          <h4 className="mb-4">📁 Загрузка фото</h4>
          
          {/* Область перетаскивания */}
          <div 
            className={`file-upload-area ${dragOver ? 'dragover' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="mb-3">
              <span style={{ fontSize: '3rem' }}>📸</span>
            </div>
            <h5>Перетащите фото сюда</h5>
            <p className="text-muted mb-3">или</p>
            
            <Form.Group>
              <Form.Control 
                type="file" 
                multiple 
                accept="image/*"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
                id="file-input"
              />
              <Button 
                variant="outline-primary"
                onClick={() => document.getElementById('file-input').click()}
              >
                Выбрать файлы
              </Button>
            </Form.Group>
            
            <Form.Text className="text-muted d-block mt-2">
              Поддерживаются: JPG, PNG, GIF • Максимальный размер: 10MB
            </Form.Text>
          </div>

          {files.length > 0 && (
            <Alert variant="info" className="mt-3">
              📸 Выбрано файлов: {files.length}
            </Alert>
          )}

          <div className="d-flex gap-2 mt-4">
            <Button 
              variant="primary" 
              onClick={handleUpload}
              disabled={files.length === 0 || uploading}
              className="flex-fill"
            >
              {uploading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" />
                  Загрузка...
                </>
              ) : (
                '🚀 Добавить в портфолио'
              )}
            </Button>

            {currentPortfolio.images.length > 0 && (
              <Button 
                variant="outline-danger" 
                onClick={clearAllImages}
              >
                🗑️ Очистить
              </Button>
            )}
          </div>
        </Card.Body>
      </Card>

      {/* Галерея загруженных фото */}
      {currentPortfolio.images.length > 0 && (
        <Card className="mt-4">
          <Card.Body>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="mb-0">Фото в портфолио</h5>
              <span className="badge bg-primary">
                {currentPortfolio.images.length} фото
              </span>
            </div>
            
            <div className="portfolio-grid">
              {currentPortfolio.images.map((image, index) => (
                <div key={image.id} className="portfolio-item">
                  <img 
                    src={image.preview} 
                    alt={image.name}
                    className="portfolio-image"
                  />
                  <div className="portfolio-overlay">
                    <Button 
                      variant="danger" 
                      size="sm"
                      onClick={() => removeImage(index)}
                    >
                      Удалить
                    </Button>
                  </div>
                  <div className="p-3">
                    <h6 className="mb-1">{image.name}</h6>
                    <small className="text-muted">
                      {image.uploadDate}
                    </small>
                  </div>
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>
      )}

      {currentPortfolio.images.length === 0 && (
        <Card className="mt-4">
          <Card.Body className="text-center py-5">
            <div className="mb-3">
              <span style={{ fontSize: '3rem' }}>📷</span>
            </div>
            <h5>В портфолио пока нет фото</h5>
            <p className="text-muted">
              Загрузите фото, чтобы ваше портфолио стало видимым для клиентов
            </p>
          </Card.Body>
        </Card>
      )}
    </div>
  );
}

export default UploadForm;