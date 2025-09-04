import { Badge } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

const NavBar = ({setcategories}) => {
  return (
      <Navbar bg="light" data-bs-theme="light">
        <Container>
          <Navbar.Brand href="">
            <Badge bg='danger' className='p-3'>News App</Badge>
          </Navbar.Brand>
          <Nav className="me-auto">
           
            <Nav.Link onClick={ ()=> setcategories('business')} >Business</Nav.Link>
            <Nav.Link  onClick={ ()=> setcategories('sports')} >Sports</Nav.Link>
            <Nav.Link  onClick={ ()=> setcategories('entertainment')} >Entertaiment</Nav.Link>
             <Nav.Link  onClick={ ()=> setcategories('health')} >Health</Nav.Link>
            <Nav.Link  onClick={ ()=> setcategories('science')} >Science</Nav.Link>
            <Nav.Link  onClick={ ()=> setcategories('technology')} >Technology</Nav.Link>

          </Nav>
        </Container>
      </Navbar>
  )
}

export default NavBar
