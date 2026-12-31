/**
 * DATA FILE — Aggiorna facilmente qui testi, immagini, GIF, video e FAQ!
 *
 * Tipi di media supportati per ogni blocco:
 *   - type: 'image' -> .png / .jpg / .webp
 *   - type: 'gif'   -> .gif animata
 *   - type: 'video' -> .mp4 / .webm (autoplay silenzioso, loop, playsInline per mobile)
 *
 * Metti i tuoi file in: public/media/
 * e riferiscili con percorso: '/media/nome-file.estensione'
 */

export const HERO_DATA = {
  logo: '/media/logo.png',
  logoAlt: 'Death Battles Card Game',
  subtitle:
    'Un diario visivo di come prende forma il progetto. Nuove carte, luci, animazioni e prototipi — un aggiornamento alla volta.',
  media: {
    type: 'image',
    src: '/media/hero-card.jpg',
    alt: 'Carta olografica in vetro satinato fluttuante su sfondo scuro synthwave',
    aspect: '16x9',
  },
};

export const PINNED_SHOWCASE = {
  media: {
    type: 'image',
    src: '/media/update-lighting.jpg',
    alt: 'Tre pannelli di vetro traslucido con illuminazione volumetrica ciano e viola',
    aspect: '16x9',
  },
  captions: [
    {
      title: 'Nuovo sistema di luce e vetro.',
      body: 'Ogni carta ora rifrange i colori dell’arena in tempo reale con riflessi morbidi e profondità calibrata.',
    },
    {
      title: 'Leggibilità pulita anche su mobile.',
      body: 'Contrasti bilanciati, zero rumore visivo e bordi sottili pensati per schermi piccoli e grandi.',
    },
    {
      title: 'Fluido dal primo frame.',
      body: 'Shader semplificati e transizioni leggere per mantenere 60 fps stabili durante tutta la partita.',
    },
  ],
};

export const UPDATES = [
  {
    id: 'update-01',
    layout: 'split-left',
    title: 'L’arena prende profondità.',
    description:
      'Abbiamo ripensato lo spazio di gioco riducendo gli elementi superflui: una griglia prospettica minimale, riflessi morbidi sul piano scuro e un’atmosfera più calma e immersiva.',
    media: {
      type: 'image',
      src: '/media/update-arena.jpg',
      alt: 'Tavolo di gioco minimalista in ossidiana con griglia prospettica magenta',
      aspect: '16x9',
      badge: 'IMG',
    },
  },
  {
    id: 'update-02',
    layout: 'split-right',
    title: 'Il mazzo e la sensazione al tatto.',
    description:
      'Nuovo design del dorso e dello spessore delle carte. Ogni livello di vetro aggiunge un bordo olografico discreto che reagisce alla luce quando il mazzo viene pescato.',
    media: {
      type: 'image',
      src: '/media/update-deck.jpg',
      alt: 'Dettaglio macro di un mazzo di carte traslucido con riflessi tramonto e ciano',
      aspect: '4x5',
      badge: 'IMG',
    },
  },
  {
    id: 'update-03',
    layout: 'wide',
    title: 'Animazioni di pescata e combo.',
    description:
      'Questo spazio è già pronto per ospitare una clip video MP4/WebM o una GIF del gameplay. Basta caricare il file in public/media/ e indicarlo in src/data/updates.js.',
    media: {
      type: 'video',
      src: '', // Esempio: '/media/gameplay-demo.mp4'
      poster: '/media/hero-card.jpg',
      alt: 'Anteprima slot video gameplay',
      aspect: '16x9',
      badge: 'VIDEO SLOT',
      placeholderLabel: 'VIDEO',
      placeholderHint: 'Inserisci /media/tuo-video.mp4 in src/data/updates.js',
    },
  },
  {
    id: 'update-04',
    layout: 'gallery',
    title: 'Frammenti e test in corso.',
    description:
      'Una raccolta parallela di immagini, GIF e prove di movimento man mano che i dettagli prendono forma.',
    items: [
      {
        title: 'Test rifrazione · GIF',
        text: 'Slot dedicato a una GIF in loop per mostrare micro-animazioni, hover o effetti particellari.',
        media: {
          type: 'gif',
          src: '', // Esempio: '/media/card-glow.gif'
          alt: 'Slot GIF animazione carta',
          aspect: '4x3',
          badge: 'GIF SLOT',
          placeholderLabel: 'GIF',
          placeholderHint: 'Inserisci /media/tua-animazione.gif',
        },
      },
      {
        title: 'Studio cromatico Arena',
        text: 'Equilibrio tra nero profondo, accenti ciano e riflessi magenta per mantenere un look pulito e notturno.',
        media: {
          type: 'image',
          src: '/media/update-arena.jpg',
          alt: 'Studio palette arena notturna',
          aspect: '4x3',
          badge: 'IMG',
        },
      },
    ],
  },
];

export const FAQ_DATA = [
  {
    question: 'È possibile aggiungere i personaggi che mi piacciono?',
    answer:
      'Ogni personaggio che possiede un potere/abilità/capacità unica è il benvenuto. Non è necessario che siano forti, ma devono avere un senso.',
  },
  {
    question: 'In che modo posso guadagnare punti da spendere per le carte?',
    answer:
      'La valuta di gioco si ottiene principalmente attraverso le partite classificate, ma anche attraverso le attività del nostro gruppo telegram: giocando ai minigiochi, creando schede dei personaggi, invitando i vostri amici e iniziando discussioni interessanti',
  },
  {
    question: 'Domanda seria: come fate con il copyright?',
    answer:
      "Per quanto un disclaimer nella homepage e l'appello al fair use possano aiutare, le nostre vere armi sono due: il progetto è senza scopo di lucro, quindi il gioco verrà mantenuto totalmente gratuito, e non sarà distribuito pubblicamente, quindi mantenuto accessibile solo ai nostri amici e ai membri del nostro gruppo!",
  },
];

export const OUTRO_DATA = {
  title: 'In continuo divenire.',
  text: 'Ogni nuovo traguardo verrà aggiunto qui sotto forma di immagini, gif, video e brevi note. Torna quando vuoi per vedere come evolve il progetto.',
  meta: 'Death Battles Card Game',
};
