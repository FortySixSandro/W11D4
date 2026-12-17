# W11D4 – Spaceflight News (React + TypeScript)

Esercizio EPICODE W11-D4: applicazione React scritta in TypeScript che mostra le notizie della [Spaceflight News API](https://api.spaceflightnewsapi.net/v4/docs/).

## Funzionalità

- **Home**: lista di articoli con un limite per pagina (6, 9, 12 o 24), bottone "Carica altri" e ricerca per parola chiave.
- **Dettaglio** (`/article/:id`): recupera il singolo articolo dall'API e ne mostra immagine, fonte, autori, date, riassunto e link all'originale.
- **Salvate**: articoli preferiti, conservati nel `localStorage`.
- Pagina 404 per gli indirizzi che non esistono.

## Stack

Vite, React 19, TypeScript, React Router 7, React Bootstrap.

## Avvio

```bash
npm install
npm run dev
```
