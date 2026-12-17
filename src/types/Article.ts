// Tipi che descrivono i dati restituiti dalla Spaceflight News API (v4)

// Un autore dell'articolo
export interface Author {
  name: string
  socials: Record<string, string> | null // può mancare, quindi null
}

// Un singolo articolo
export interface Article {
  id: number
  title: string
  authors: Author[]
  url: string
  image_url: string
  news_site: string
  summary: string
  published_at: string // data in formato ISO, es. "2026-12-17T05:50:01Z"
  updated_at: string
  featured: boolean
}

// La risposta dell'endpoint /articles/ (lista paginata)
export interface ArticlesResponse {
  count: number // quanti articoli esistono in totale
  next: string | null // link alla pagina successiva (null se non c'è)
  previous: string | null // link alla pagina precedente
  results: Article[] // gli articoli di questa pagina
}
