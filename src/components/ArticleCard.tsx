import { Button, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import type { Article } from '../types/Article'
import { formatDate } from '../utils/formatDate'

interface ArticleCardProps {
  article: Article
  saved: boolean
  onToggleSave: (article: Article) => void // una funzione che riceve un Article e non restituisce niente
}

const ArticleCard = ({ article, saved, onToggleSave }: ArticleCardProps) => (
  <Card className="h-100 shadow-sm">
    <Card.Img
      variant="top"
      src={article.image_url}
      alt={article.title}
      className="article-img"
      // Se l'immagine non si carica la nascondiamo, così la card non mostra l'icona rotta
      onError={(e) => (e.currentTarget.style.display = 'none')}
    />
    <Card.Body className="d-flex flex-column">
      <Card.Title>{article.title}</Card.Title>
      <Card.Subtitle className="mb-2 text-muted small">
        {article.news_site} · {formatDate(article.published_at)}
      </Card.Subtitle>
      <Card.Text className="article-summary">{article.summary}</Card.Text>
      {/* mt-auto spinge i bottoni in fondo alla card */}
      <div className="mt-auto d-flex gap-2">
        {/* Un Link di react-router con le classi di un bottone Bootstrap */}
        <Link to={`/article/${article.id}`} className="btn btn-primary">
          Leggi
        </Link>
        <Button variant={saved ? 'warning' : 'outline-warning'} onClick={() => onToggleSave(article)}>
          {saved ? 'Salvato' : 'Salva'}
        </Button>
      </div>
    </Card.Body>
  </Card>
)

export default ArticleCard
