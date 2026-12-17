import { Alert, Col, Container, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import ArticleCard from '../components/ArticleCard'
import type { Article } from '../types/Article'

interface SavedProps {
  articles: Article[]
  isSaved: (id: number) => boolean
  onToggleSave: (article: Article) => void
}

const Saved = ({ articles, isSaved, onToggleSave }: SavedProps) => (
  <Container className="pb-5">
    <h1 className="fw-semibold mb-4">Articoli salvati</h1>

    {articles.length === 0 ? (
      <Alert variant="info">
        Non hai ancora salvato nessun articolo. <Link to="/">Vai alle notizie</Link>
      </Alert>
    ) : (
      <Row xs={1} md={2} lg={3} className="g-4">
        {articles.map((article) => (
          <Col key={article.id}>
            <ArticleCard article={article} saved={isSaved(article.id)} onToggleSave={onToggleSave} />
          </Col>
        ))}
      </Row>
    )}
  </Container>
)

export default Saved
