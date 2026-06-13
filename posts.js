/**
 * posts.js — sorgente unica di tutti i contenuti del blog.
 *
 * Per aggiungere un nuovo articolo usa il pannello admin (admin.html),
 * oppure aggiungi un oggetto IN CIMA a SUZY_DATA (il più recente prima).
 *
 * Campi:
 *   page:   'nomefile.html'  →  link alla pagina articolo completa
 *           null             →  link alla card nel blog
 *   coords: [lat, lon]       →  mostra marker sulla mappa
 *           null             →  nessun marker
 */

const SUZY_DATA = [

  {
    id:            'kyoto-in-autunno-foglie-rosse-e-silenzi',
    title:         'Kyoto in autunno: foglie rosse e silenzi',
    country:       'Giappone',
    category:      'cultura',
    categoryLabel: 'Cultura',
    date:          '13 Giugno 2026',
    readTime:      '5 min',
    excerpt:       'prova articolo da scrivere',
    seed:          'kyototempleonfall',
    page:          'kyoto.html',
    coords:        [35, 135],
    mapName:       'Kyoto, Giappone',
    mapDesc:       'Templi, foglie rosse e il Giappone autentico.'
  },

  {
    id:            'manila',
    title:         'Manila in realtà: 2 facce della stessa medaglia',
    country:       'Filippine',
    category:      'cultura',
    categoryLabel: 'Cultura',
    date:          '13 Giugno 2026',
    readTime:      '5 min',
    excerpt:       'C\'è una frase che ricorre tra chi visita Manila per la prima volta: <em>"Non so se l\'ho amata o se l\'ho odiata."</em>',
    seed:          'manilacity2026',
    page:          'manila.html',
    coords:        [14.5995, 120.9842],
    mapName:       'Manila, Filippine',
    mapDesc:       'Una città di contrasti: grattacieli e mercati, caos e gentilezza.'
  },

  {
    id:            'lisbona',
    title:         'La magia di Lisbona al tramonto: la mia città del cuore',
    country:       'Portogallo',
    category:      'sede',
    categoryLabel: 'Sede Principale',
    date:          '15 Maggio 2026',
    readTime:      '5 min',
    excerpt:       'Dai vicoli di Alfama alle terrazze dei miradouros con vista sul Tago, Lisbona mi ha rubato il cuore fin dal primo giorno. Ecco come viverla come una locale.',
    seed:          'lisbonsunset42',
    page:          null,
    coords:        [38.7223, -9.1393],
    mapName:       'Lisbona, Portogallo',
    mapDesc:       'Dove tutto ha avuto inizio. Pastéis de nata e tramonti all\'ora d\'oro.',
    isHome:        true
  },

  {
    id:            'bangkok',
    title:         'Street food a Bangkok: guida definitiva per i veri golosi',
    country:       'Tailandia',
    category:      'cibo',
    categoryLabel: 'Cibo',
    date:          '2 Aprile 2026',
    readTime:      '7 min',
    excerpt:       'Pad Thai alle 2 di notte, mango sticky rice all\'alba e zuppe fumanti ad ogni angolo. Bangkok è il paradiso assoluto del cibo di strada.',
    seed:          'bangkoknight77',
    page:          null,
    coords:        [13.7563, 100.5018],
    mapName:       'Bangkok, Tailandia',
    mapDesc:       'Il paradiso del cibo di strada. Ogni angolo è un nuovo sapore.'
  },

  {
    id:            'santorini',
    title:         'Santorini fuori stagione: come scoprire l\'isola vera',
    country:       'Grecia',
    category:      'cultura',
    categoryLabel: 'Cultura',
    date:          '18 Febbraio 2026',
    readTime:      '6 min',
    excerpt:       'Senza le folle estive, Santorini rivela il suo vero carattere: gatti sui muri bianchi, tramonti senza folla e locali che finalmente hanno tempo per te.',
    seed:          'santoriniblue19',
    page:          null,
    coords:        [36.3932, 25.4615],
    mapName:       'Santorini, Grecia',
    mapDesc:       'Cupole blu e tramonti impossibili.'
  },

  {
    id:            'tokyo',
    title:         'Tokyo in primavera: tra hanami e silenzi inaspettati',
    country:       'Giappone',
    category:      'cultura',
    categoryLabel: 'Cultura',
    date:          '10 Gennaio 2026',
    readTime:      '8 min',
    excerpt:       'Sotto i ciliegi in fiore nei parchi di Shinjuku e Ueno, ho capito perché i giapponesi dedicano intere settimane alla meraviglia dei petali rosa.',
    seed:          'tokyospring55',
    page:          null,
    coords:        [35.6762, 139.6503],
    mapName:       'Tokyo, Giappone',
    mapDesc:       'Fiori di ciliegio e bellissimo caos controllato.'
  },

  {
    id:            'marrakech',
    title:         'Marrakech in 48 ore: un\'overdose di colori e profumi',
    country:       'Marocco',
    category:      'avventura',
    categoryLabel: 'Avventura',
    date:          '5 Dicembre 2025',
    readTime:      '6 min',
    excerpt:       'I suq che si intrecciano come labirinti, le spezie che colorano l\'aria, i riad nascosti dietro porte anonime. Marrakech è la città più cinematografica del mondo.',
    seed:          'marrakechsouk33',
    page:          null,
    coords:        [31.6295, -7.9811],
    mapName:       'Marrakech, Marocco',
    mapDesc:       'I suq, i colori, la gloriosa follia.'
  },

  {
    id:            'bali',
    title:         'Bali all\'alba: terrazze di riso, templi e pace dell\'anima',
    country:       'Indonesia',
    category:      'avventura',
    categoryLabel: 'Avventura',
    date:          '20 Ottobre 2025',
    readTime:      '5 min',
    excerpt:       'Svegliarsi prima del sole a Tegallalang per vedere le terrazze di riso emergere dalla nebbia è un\'esperienza che ti cambia.',
    seed:          'balitemple88',
    page:          null,
    coords:        [-8.3405, 115.092],
    mapName:       'Bali, Indonesia',
    mapDesc:       'Terrazze di riso all\'alba, incenso nei templi e surf.'
  },

  {
    id:            'amalfi',
    title:         'Costiera Amalfitana: limoni, vertigini e acqua turchese',
    country:       'Italia',
    category:      'cultura',
    categoryLabel: 'Cultura',
    date:          '8 Settembre 2025',
    readTime:      '7 min',
    excerpt:       'Guidare sulla Statale Amalfitana con il mare sotto i piedi e i limoneti sopra la testa è terrificante e bellissimo allo stesso tempo.',
    seed:          'amalfidrive61',
    page:          null,
    coords:        [40.634, 14.6027],
    mapName:       'Costiera Amalfitana, Italia',
    mapDesc:       'Alberi di limoni, strade a picco sul mare e l\'acqua più azzurra.'
  },

  {
    id:            'hanoi',
    title:         'Hanoi con occhi lenti: la lentezza come atto rivoluzionario',
    country:       'Vietnam',
    category:      'cibo',
    categoryLabel: 'Cibo',
    date:          '15 Luglio 2025',
    readTime:      '6 min',
    excerpt:       'Nel caos delle motociclette del quartiere vecchio ho trovato una pace inaspettata. Hanoi non si capisce di fretta.',
    seed:          'hanoioldquarter14',
    page:          null,
    coords:        [21.0278, 105.8342],
    mapName:       'Hanoi, Vietnam',
    mapDesc:       'Moto, pho fumante e la magia del quartiere vecchio.'
  }

];
