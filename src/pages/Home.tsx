import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Alert, Button, Col, Container, Form, Row, Spinner } from 'react-bootstrap'
import ArticleCard from '../components/ArticleCard'
import type { Article, ArticlesResponse } from '../types/Article'
import { API_URL } from '../utils/api'

// Quanti articoli chiedere per volta: il limite richiesto dal prof
const LIMIT_OPTIONS = [6, 9, 12, 24]

interface HomeProps {
  isSaved: (id: number) => boolean
  onToggleSave: (article: Article) => void
}

const Home = ({ isSaved, onToggleSave }: HomeProps) => {
  const [articles, setArticles] = useState<Article[]>([]) // articoli mostrati
  const [count, setCount] = useState<number>(0) // totale articoli sul server
  const [limit, setLimit] = useState<number>(9) // quanti per "pagina"
  const [offset, setOffset] = useState<number>(0) // da quale articolo partire
  const [search, setSearch] = useState<string>('') // testo scritto nell'input
  const [query, setQuery] = useState<string>('') // ricerca confermata con Invio
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null) // null = nessun errore

  // Si riesegue quando cambiano la ricerca, il limite o l'offset
  useEffect(() => {
    let ignore = false // diventa true se l'effetto viene "superato" da uno più nuovo

    const getArticles = async () => {
      setLoading(true)
      setError(null)
      try {
        // URLSearchParams costruisce la query string: ?limit=9&offset=0&search=...
        const params = new URLSearchParams({ limit: String(limit), offset: String(offset) })
        if (query) params.set('search', query)

        const res = await fetch(`${API_URL}/articles/?${params}`)
        if (!res.ok) throw new Error(`Errore nel caricamento (${res.status})`)

        const data: ArticlesResponse = await res.json()
        if (ignore) return // risposta vecchia: la scartiamo

        setCount(data.count)
        // offset 0 = nuova lista; altrimenti aggiungiamo in coda ("Carica altri")
        setArticles((prev) => (offset === 0 ? data.results : [...prev, ...data.results]))
      } catch (err) {
        // in TS l'errore del catch è "unknown": controlliamo che sia davvero un Error
        if (!ignore) setError(err instanceof Error ? err.message : 'Errore sconosciuto')
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    getArticles()

    // Cleanup: parte prima dell'effetto successivo (o quando il componente sparisce)
    return () => {
      ignore = true
    }
  }, [query, limit, offset])

  // Invio nel form di ricerca
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault() // niente ricaricamento della pagina
    setQuery(search.trim())
    setOffset(0) // ricerca nuova = si riparte dall'inizio
  }

  // Cambio del numero di articoli per volta
  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit)
    setOffset(0)
  }

  // Ci sono ancora articoli da caricare?
  const hasMore = articles.length < count

  return (
    <Container className="pb-5">
      <div className="text-center mb-4">
        <h1 className="fw-semibold">Benvenuti su Spaceflight News</h1>
        <p className="lead text-muted mb-0">Le ultime notizie sui voli spaziali</p>
        <p className="text-muted">{count} articoli disponibili</p>
      </div>

      <Form onSubmit={handleSubmit} className="mb-4">
        <Row className="g-2">
          <Col md={9}>
            <Form.Control
              type="search"
              placeholder="Cerca (es. Artemis) e premi Invio"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Col>
          <Col md={3}>
            <Form.Select
              value={limit}
              // il value di un <select> è sempre una stringa: lo convertiamo in numero
              onChange={(e) => handleLimitChange(Number(e.target.value))}
              aria-label="Articoli per pagina"
            >
              {LIMIT_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n} articoli per volta
                </option>
              ))}
            </Form.Select>
          </Col>
        </Row>
      </Form>

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && articles.length === 0 && (
        <Alert variant="info">Nessun articolo trovato per "{query}".</Alert>
      )}

      <Row xs={1} md={2} lg={3} className="g-4">
        {articles.map((article) => (
          <Col key={article.id}>
            <ArticleCard
              article={article}
              saved={isSaved(article.id)}
              onToggleSave={onToggleSave}
            />
          </Col>
        ))}
      </Row>

      <div className="text-center mt-4">
        {loading ? (
          <Spinner animation="border" variant="primary" />
        ) : (
          hasMore && (
            <Button variant="outline-primary" onClick={() => setOffset(offset + limit)}>
              Carica altri {limit}
            </Button>
          )
        )}
      </div>
    </Container>
  )
}

export default Home
