import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import TopBar from './components/TopBar'
import Home from './pages/Home'
import ArticleDetail from './pages/ArticleDetail'
import Saved from './pages/Saved'
import NotFound from './pages/NotFound'
import type { Article } from './types/Article'

// Chiave con cui salviamo i preferiti nel localStorage del browser
const STORAGE_KEY = 'spaceflight-saved'

function App() {
  // Gli articoli salvati: un array di Article.
  // La funzione dentro useState gira solo al primo render e legge il localStorage.
  const [saved, setSaved] = useState<Article[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? (JSON.parse(stored) as Article[]) : []
  })

  // Ogni volta che "saved" cambia, lo riscriviamo nel localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
  }, [saved])

  // true se l'articolo con questo id è già tra i salvati
  const isSaved = (id: number): boolean => saved.some((a) => a.id === id)

  // Se è salvato lo togliamo, altrimenti lo aggiungiamo
  const toggleSave = (article: Article): void => {
    setSaved((prev) =>
      prev.some((a) => a.id === article.id)
        ? prev.filter((a) => a.id !== article.id)
        : [...prev, article],
    )
  }

  return (
    <>
      <TopBar savedCount={saved.length} />
      <Routes>
        <Route path="/" element={<Home isSaved={isSaved} onToggleSave={toggleSave} />} />
        <Route
          path="/article/:id"
          element={<ArticleDetail isSaved={isSaved} onToggleSave={toggleSave} />}
        />
        <Route
          path="/saved"
          element={<Saved articles={saved} isSaved={isSaved} onToggleSave={toggleSave} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
