# Formularium

Formulario di matematica consultabile come un libro: indice laterale, ricerca istantanea e formule
tipografiche (frazioni, apici, limiti) renderizzate senza dipendenze matematiche esterne.

## Stack

- React 18 + Vite 5
- CSS puro (`src/styles/theme.css`, `src/styles/layout.css`)
- Contenuti in JSON (`src/data/*.json`)
- Font STIX Two Text self-hosted (`@fontsource/stix-two-text`)

## Comandi

```bash
npm install
npm run dev        # sviluppo con HMR (http://localhost:5173)
npm run build      # build di produzione in dist/
npm run preview    # anteprima della build
npm run lint       # ESLint
npm run format     # Prettier (scrive i file)
npm test           # test del parser (Vitest)
npm run validate   # validazione dei file dati
```

`predev`/`prebuild` generano `public/contenuto.html`, `public/contenuto-en.html` e
`public/contenuto-ja.html`: versioni statiche e indicizzabili del formulario in italiano, inglese e
giapponese (utili per SEO / crawler e come fallback senza JavaScript).

## Struttura

```
src/
  App.jsx                 stato applicazione, routing su hash, ricerca, preferiti
  components/
    Header.jsx            ricerca, tema, preferiti, selettore lingua
    Indice.jsx            indice di navigazione (con focus trap su mobile)
    Capitolo.jsx          sezione con elenco di formule
    Formule.jsx           lista, copia e preferiti per formula
    Formula.jsx           rendering tipografico delle formule
    Stampa.jsx            contenuto completo per la stampa/PDF
  data/                   contenuti (base, algebra, geometria, trigonometria, analisi)
  i18n/                   testi e traduzioni (it, en, ja), normalizzazione funzioni
  lib/
    frazioni.js           parser delle formule
    dati.js               helper (id e testo delle formule)
    evidenzia.jsx         evidenziazione dei risultati di ricerca
  styles/                 tema (chiaro/scuro) e layout
scripts/
  valida-dati.mjs         controllo dello schema dei JSON
  genera-statico.mjs      genera public/contenuto*.html (it, en, ja)
public/                   favicon, manifest, robots.txt
```

## Aggiungere una formula

In un file dentro `src/data/`, aggiungi una coppia `[nome, formula]` all'array `formule` di una
sezione. La formula è una stringa; `a/b` diventa una frazione, `a^2` un apice, `lim x → 0` un limite.
Per una procedura a passi usa un array di stringhe, che viene mostrato come elenco numerato:

```json
["Ordine delle operazioni", ["parentesi", "potenze e radici", "× ÷", "+ −"]]
```

Dopo una modifica esegui `npm run validate` (e `npm test` se hai toccato il parser).

## Funzionalità

- Pagina nello URL (`#p3`): link condivisibili, refresh e cronologia del browser.
- Frecce sinistra/destra per sfogliare; `Esc` chiude indice e ricerca.
- Ricerca con evidenziazione dei match.
- Copia formula e preferiti (salvati in `localStorage`).
- Lingue italiano, inglese e giapponese (selettore nell'header, scelta persistita).
- Tema chiaro/scuro manuale (persistito) oltre a quello di sistema.
- Stampa/PDF dell'intero formulario, con contenuto completo ottimizzato per la carta.

## Deploy

La build usa percorsi relativi (`base: "./"`) e il routing è su hash, quindi funziona su qualsiasi
hosting statico (GitHub Pages, Netlify, Vercel, ...) senza riscritture lato server.

## Licenza

MIT — vedi [LICENSE](LICENSE).
