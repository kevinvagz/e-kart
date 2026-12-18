import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import Badge from 'react-bootstrap/Badge';


function Header() {
  return (
   <Navbar expand={true} className="ekart-navbar" data-bs-theme="dark">
      <Container>
        <Navbar.Brand as={Link} to="/" style={{ color: '#fff', textDecoration: 'none' }}>
          <i className="fa-solid fa-cart-shopping fa-float me-3"></i>
          EKART
        </Navbar.Brand>

        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/wishlist" style={{ color: '#fff', textDecoration: 'none' }}>
            WISHLIST
            <Badge bg="secondary"className='ms-1' >3</Badge>
          </Nav.Link>

          <Nav.Link as={Link} to="/cart" style={{ color: '#fff', textDecoration: 'none' }}>
            CART
             <Badge bg="secondary"className='ms-1' >4</Badge>
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default Header;