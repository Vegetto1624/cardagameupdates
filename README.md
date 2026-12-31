# CARDA — Project Updates

Landing page singola minimalista in stile **Synthwave + Glassmorphism** per mostrare gli aggiornamenti di sviluppo con immagini, GIF, video e testo animati allo scorrimento.

- Zero pulsanti o menu di navigazione
- Animazioni scroll-driven fluide (stile Apple / Robot City) con **Framer Motion** e **Lenis**
- Ottimizzata per mobile e desktop
- Pronta per il deploy su **Vercel**

## Come aggiungere o modificare gli update

1. Inserisci le tue immagini (`.jpg`, `.png`, `.webp`), GIF (`.gif`) o video (`.mp4`, `.webm`) nella cartella `public/media/`.
2. Apri `src/data/updates.js` e modifica i testi oppure aggiungi un nuovo oggetto nell'array `UPDATES`.

Esempio per un video:

```js
{
  id: 'update-05',
  layout: 'wide', // 'split-left' | 'split-right' | 'wide' | 'gallery'
  version: 'Update 05',
  date: 'Gennaio 2027',
  accent: 'cyan', // 'cyan' | 'magenta' | 'violet'
  title: 'Nuove animazioni in partita.',
  description: 'Descrizione breve dell’aggiornamento.',
  media: {
    type: 'video', // 'image' | 'gif' | 'video'
    src: '/media/gameplay-demo.mp4',
    poster: '/media/hero-card.jpg',
    alt: 'Video dimostrativo del gameplay',
    aspect: '16x9',
    badge: 'VIDEO',
  },
}
```

## Comandi locali

```bash
npm install
npm run dev
npm run build
```

## Deploy su Vercel

1. Collega la repository GitHub `Vegetto1624/cardagameupdates` su Vercel.
2. Framework Preset: **Vite** (viene rilevato automaticamente da `vercel.json`).
3. Ogni `git push` su `main` aggiornerà il sito automaticamente.
