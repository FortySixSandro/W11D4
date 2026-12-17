# W11D4: Spaceflight News (React + TypeScript)

Esercizio EPICODE del W11-D4. È un'app React scritta in TypeScript che mostra le notizie della [Spaceflight News API](https://api.spaceflightnewsapi.net/v4/docs/).

## Cosa fa

In home vedi gli ultimi articoli, 9 alla volta. Dalla tendina puoi cambiare il limite (6, 9, 12 o 24) e con "Carica altri" scarichi la pagina successiva. C'è anche una ricerca per parola chiave, che parte quando premi Invio.

Cliccando "Leggi" si apre la pagina `/article/:id`, che chiede all'API il singolo articolo e ne mostra immagine, fonte, autori, date, riassunto e link all'originale.

Gli articoli salvati finiscono nella pagina "Salvate" e restano nel `localStorage` anche dopo un refresh. Gli indirizzi che non esistono mostrano una pagina 404.

## Stack

Vite, React 19, TypeScript, React Router 7, React Bootstrap.

## Avvio

```bash
npm install
npm run dev
```
