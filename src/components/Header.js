import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';

function Header() {
  return (
    <Navbar bg="white" expand="lg" className="navbar">
      <Container>
        <Navbar.Brand href="/" className="d-flex align-items-center">
          <span style={{ 
            background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 700,
            fontSize: '1.5rem'
          }}>
            📷 PhotoFolio
          </span>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link 
              href="/" 
              className="fw-medium text-secondary mx-2"
              style={{ transition: 'var(--transition)' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--primary-color)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--secondary-color)'}
            >
              Главная
            </Nav.Link>
            <Nav.Link 
              href="/author" 
              className="fw-medium text-secondary mx-2"
              style={{ transition: 'var(--transition)' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--primary-color)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--secondary-color)'}
            >
              Мое портфолио
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;