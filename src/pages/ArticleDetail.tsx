import { useEffect, useState } from 'react'
import { Alert, Badge, Button, Col, Container, Image, Row, Spinner } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import type { Article } from '../types/Article'
import { API_URL } from '../utils/api'
import { formatDate } from '../utils/formatDate'

interface ArticleDetailProps {
  isSaved: (id: number) => boolean
  onToggleSave: (article: Article) => void
}

const ArticleDetail = ({ isSaved, onToggleSave }: ArticleDetailProps) => {
  // Legge ":id" dall'URL (/article/41469). È sempre una stringa (o undefined).
  const { id } = useParams<{ id: string }>()

  // null finché l'articolo non è arrivato
  const [article, setArticle] = useState<Article | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false

    const getArticle = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`${API_URL}/articles/${id}/`)
        // 404 = l'id non esiste
        if (res.status === 404) throw new Error('Articolo non trovato')
        if (!res.ok) throw new Error(`Errore nel caricamento (${res.status})`)

        const data: Article = await res.json()
        if (!ignore) setArticle(data)
      } catch (err) {
        if (!ignore) setError(err instanceof Error ? err.message : 'Errore sconosciuto')
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    getArticle()
    return () => {
      ignore = true
    }
  }, [id]) // se cambia l'id nell'URL, ricarichiamo

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
      </Container>
    )
  }

  // Da qui in giù, se article è null mostriamo l'errore.
  // Dopo questo if TypeScript "sa" che article NON è null (narrowing).
  if (error || !article) {
    return (
      <Container>
        <Alert variant="danger">{error ?? 'Articolo non disponibile'}</Alert>
        <Link to="/" className="btn btn-secondary">
          ← Torna alle notizie
        </Link>
      </Container>
    )
  }

  const saved = isSaved(article.id)

  return (
    <Container className="pb-5">
      <Row className="justify-content-center">
        <Col lg={9}>
          <Link to="/" className="btn btn-link px-0 mb-3">
            ← Torna alle notizie
          </Link>

          <Image
            src={article.image_url}
            alt={article.title}
            fluid
            rounded
            className="w-100 detail-img mb-4"
          />

          <div className="d-flex flex-wrap gap-2 mb-2">
            <Badge bg="dark">{article.news_site}</Badge>
            {article.featured && <Badge bg="warning" text="dark">In evidenza</Badge>}
          </div>

          <h1 className="fw-semibold">{article.title}</h1>

          <p className="text-muted">
            {/* map + join: "Autore 1, Autore 2" */}
            {article.authors.map((a) => a.name).join(', ')} · Pubblicato il{' '}
            {formatDate(article.published_at)}
            {/* Mostriamo l'aggiornamento solo se è diverso dalla pubblicazione */}
            {article.updated_at !== article.published_at && (
              <> · Aggiornato il {formatDate(article.updated_at)}</>
            )}
          </p>

          <p className="fs-5">{article.summary}</p>

          <div className="d-flex flex-wrap gap-2 mt-4">
            {/* target _blank = nuova scheda; rel per sicurezza */}
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Leggi l'articolo completo su {article.news_site}
            </a>
            <Button variant={saved ? 'warning' : 'outline-warning'} onClick={() => onToggleSave(article)}>
              {saved ? 'Rimuovi dai salvati' : 'Salva'}
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default ArticleDetail
