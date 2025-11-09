import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Nav, Container, Alert, Button } from 'react-bootstrap';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const HomePage = () => (
    <Container className="mt-5 text-center">
      <h1>Добро пожаловать в PhotoFolio!</h1>
      <p>Платформа для создания портфолио фотографов</p>
      <Button variant="primary" onClick={() => setCurrentPage('upload')}>
        Начать работу
      </Button>
    </Container>
  );

  const UploadPage = () => (
    <Container className="mt-4">
      <Alert variant="info">
        📷 Функционал загрузки фото будет доступен после настройки
      </Alert>
      <Button variant="secondary" onClick={() => setCurrentPage('home')}>
        Назад
      </Button>
    </Container>
  );

  return (
    <div>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand>📷 PhotoFolio</Navbar.Brand>
          <Nav>
            <Nav.Link onClick={() => setCurrentPage('home')}>Главная</Nav.Link>
            <Nav.Link onClick={() => setCurrentPage('upload')}>Загрузить фото</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      {currentPage === 'home' && <HomePage />}
      {currentPage === 'upload' && <UploadPage />}
    </div>
  );
}

export default App;