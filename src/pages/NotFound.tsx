import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const NotFound = () => (
  <Container className="text-center py-5">
    <h1 className="display-4">404</h1>
    <p className="lead">Questa pagina si è persa nello spazio.</p>
    <Link to="/" className="btn btn-primary">
      Torna alle notizie
    </Link>
  </Container>
)

export default NotFound
