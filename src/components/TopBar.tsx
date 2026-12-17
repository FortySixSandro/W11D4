import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link, NavLink } from 'react-router-dom'

// Le props che TopBar si aspetta: solo il numero di articoli salvati
interface TopBarProps {
  savedCount: number
}

const TopBar = ({ savedCount }: TopBarProps) => (
  <Navbar bg="dark" data-bs-theme="dark" expand="sm" className="mb-4">
    <Container>
      <Navbar.Brand as={Link} to="/">
        Spaceflight News
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="main-nav" />
      <Navbar.Collapse id="main-nav">
        <Nav className="ms-auto">
          {/* NavLink aggiunge da solo la classe "active" sulla pagina corrente */}
          <Nav.Link as={NavLink} to="/" end>
            Notizie
          </Nav.Link>
          <Nav.Link as={NavLink} to="/saved">
            Salvate ({savedCount})
          </Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
)

export default TopBar
