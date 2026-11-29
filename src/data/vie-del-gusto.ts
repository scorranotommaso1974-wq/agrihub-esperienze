export interface TappaVia {
  nome: string;
  nomeEn: string;
  tipo: string;
  tipoEn: string;
  desc: string;
  descEn: string;
  prodotti: string[];
}

export interface ViaDelGusto {
  id: string;
  titolo: string;
  titoloEn: string;
  sottotitolo: string;
  sottotitoloEn: string;
  categoria: "filiera" | "slowfood" | "dop" | "lento";
  colore: string;
  lat: number;
  lng: number;
  durata: string;
  km: string;
  difficolta: string;
  difficoltaEn: string;
  stagione: string;
  stagioneEn: string;
  foto: string;
  desc: string;
  descEn: string;
  prodotti: string[];
  tappe: TappaVia[];
  audioUrl?: string;
  youtubeId?: string;
  thinglinkUrl?: string;
  linkInclusione?: boolean;
}

export const VIE_DEL_GUSTO: ViaDelGusto[] = [
  {
    id: "via-garofano",
    titolo: "Via del Garofano",
    titoloEn: "The Carnation Trail",
    sottotitolo: "Il fiore simbolo di Taviano",
    sottotitoloEn: "Taviano's iconic flower heritage",
    categoria: "filiera",
    colore: "#b85d3b",
    lat: 39.984,
    lng: 18.084,
    durata: "3 ore",
    km: "4 km",
    difficolta: "Facile",
    difficoltaEn: "Easy",
    stagione: "Feb – Apr",
    stagioneEn: "Feb – Apr",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/20260329_083223.jpg",
    desc: "Il percorso più identitario di Taviano: dalle serre di coltivazione al mercato floricolo, passando per le famiglie che da 70 anni custodiscono la tradizione del garofano salentino.",
    descEn:
      "Taviano's signature itinerary: from fragrant carnation greenhouses to the historic flower market, meeting families who have kept Salento floriculture alive for 70 years.",
    prodotti: ["Garofano reciso", "Essenze floreali", "Composizioni km0"],
    tappe: [
      {
        nome: "Serre Floricole di Taviano",
        nomeEn: "Taviano Flower Greenhouses",
        tipo: "Azienda agricola",
        tipoEn: "Family farm",
        desc: "Visita mattutina tra i filari fioriti: il coltivatore racconta il ciclo delle talee, il taglio corretto e il profumo unico del garofano del Basso Salento.",
        descEn:
          "Morning walk among blooming rows: learn propagation, harvesting techniques, and the unmistakable scent of Salento carnations.",
        prodotti: ["Garofano fresco", "Talee"],
      },
      {
        nome: "Laboratorio Essenze Artigianali",
        nomeEn: "Artisanal Essence Workshop",
        tipo: "Laboratorio",
        tipoEn: "Workshop",
        desc: "I petali diventano essenze naturali e saponi artigianali che raccontano l'identità olfattiva di Taviano.",
        descEn:
          "Petals are turned into natural essences and handmade soaps capturing the fragrance of Salento.",
        prodotti: ["Essenza garofano", "Sapone artigianale"],
      },
      {
        nome: "Mercato Floricolo & Ortofrutticolo",
        nomeEn: "Wholesale Flower & Produce Market",
        tipo: "Mercato storico",
        tipoEn: "Historic market",
        desc: "Il cuore pulsante della filiera salentina: dove l'antica contrattazione all'alba incontra la tracciabilità digitale.",
        descEn:
          "The beating heart of Salento's agricultural economy, where dawn trading meets modern digital traceability.",
        prodotti: ["Mazzi di garofano", "Fiori di stagione"],
      },
    ],
  },
  {
    id: "via-olio",
    titolo: "Via dell'Olio EVO",
    titoloEn: "The Extra Virgin Olive Oil Trail",
    sottotitolo: "DOP Terre d'Otranto · Cellina di Nardò",
    sottotitoloEn: "Terre d'Otranto PDO · Ancient Olive Groves",
    categoria: "dop",
    colore: "#b68938",
    lat: 39.976,
    lng: 18.092,
    durata: "4 ore",
    km: "8 km",
    difficolta: "Facile",
    difficoltaEn: "Easy",
    stagione: "Ott – Nov",
    stagioneEn: "Oct – Nov",
    foto: "/images/salento-esperienze-hero.jpg",
    desc: "Dall'uliveto al frantoio: raccolta, molitura a freddo entro 24 ore e degustazione dell'olio nuovo EVO DOP Terre d'Otranto tra gli impianti resilienti del Salento.",
    descEn:
      "From grove to mill: olive harvest, cold pressing within 24 hours, and guided tasting of Terre d'Otranto PDO extra virgin olive oil.",
    prodotti: ["Olio EVO DOP", "Olive da tavola", "Sottoli artigianali"],
    tappe: [
      {
        nome: "Oliveto & Nuovi Impianti Resilienti",
        nomeEn: "Historic & Resilient Olive Groves",
        tipo: "Azienda olivicola",
        tipoEn: "Olive estate",
        desc: "Passeggiata tra gli ulivi nella campagna tra Taviano e Ugento per scoprire la rinascita olivicola salentina.",
        descEn:
          "Walk among olive groves between Taviano and Ugento discovering Salento's post-Xylella agricultural rebirth.",
        prodotti: ["Olive Cellina di Nardò", "Cultivar resistenti"],
      },
      {
        nome: "Frantoio Cooperativo",
        nomeEn: "Cooperative Olive Mill",
        tipo: "Frantoio",
        tipoEn: "Olive mill",
        desc: "Estrazione a freddo sotto i 27 °C e assaggio guidato dell'olio nuovo appena franto su pane caldo.",
        descEn:
          "Cold extraction below 27 °C and guided tasting of freshly pressed oil on warm local bread.",
        prodotti: ["Olio EVO nuovo", "Sansa biologica"],
      },
      {
        nome: "Bottega DOP Terre d'Otranto",
        nomeEn: "PDO Tasting Shop",
        tipo: "Degustazione",
        tipoEn: "Tasting room",
        desc: "Assaggio sensoriale di oli certificati con passaporto QR di tracciabilità.",
        descEn: "Sensory olive oil tasting featuring QR-traced local bottles.",
        prodotti: ["Olio EVO DOP", "Conserve"],
      },
    ],
  },
  {
    id: "via-negramaro",
    titolo: "Via del Negramaro",
    titoloEn: "The Negramaro Wine Trail",
    sottotitolo: "Vigneti ad alberello e cantine del Basso Salento",
    sottotitoloEn: "Bush-trained vineyards & Salento cellars",
    categoria: "dop",
    colore: "#6d3b47",
    lat: 39.991,
    lng: 18.076,
    durata: "4 ore",
    km: "10 km",
    difficolta: "Media",
    difficoltaEn: "Moderate",
    stagione: "Set – Ott",
    stagioneEn: "Sep – Oct",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/20260411_192009.jpg",
    desc: "Il vitigno più antico e identitario del Salento: dai vigneti allevati ad alberello pugliese alle cantine cooperative durante la vendemmia.",
    descEn:
      "Salento's most iconic red grape: cycling or walking through traditional bush-trained vineyards to cooperative cellars during harvest.",
    prodotti: ["Negramaro IGP", "Rosato del Salento", "Uva da tavola"],
    tappe: [
      {
        nome: "Vigneto ad Alberello",
        nomeEn: "Traditional Bush-Trained Vineyard",
        tipo: "Vigneto storico",
        tipoEn: "Historic vineyard",
        desc: "Viti basse scolpite dal sole e dal vento dello Ionio, ricche di profumi mediterranei.",
        descEn:
          "Low-trained vines shaped by sun and Ionian sea breeze, yielding concentrated grapes.",
        prodotti: ["Uva Negramaro", "Uva Primitivo"],
      },
      {
        nome: "Cantina Cooperativa",
        nomeEn: "Cooperative Winery",
        tipo: "Cantina",
        tipoEn: "Winery",
        desc: "Incontro con l'enologo tra fermentazione, affinamento e degustazione abbinata a taralli e ricotta forte.",
        descEn:
          "Meet the winemaker and enjoy guided tastings paired with local taralli and artisanal cheeses.",
        prodotti: ["Negramaro IGP", "Rosato salentino"],
      },
    ],
  },
  {
    id: "via-slow-food",
    titolo: "Via dei Presidi Slow Food",
    titoloEn: "Slow Food Ark of Taste Trail",
    sottotitolo: "I sapori rari custoditi dagli agricoltori",
    sottotitoloEn: "Endangered Salento biodiversity flavours",
    categoria: "slowfood",
    colore: "#2e563f",
    lat: 39.978,
    lng: 18.068,
    durata: "5 ore",
    km: "12 km",
    difficolta: "Media",
    difficoltaEn: "Moderate",
    stagione: "Lug – Set",
    stagioneEn: "Jul – Sep",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/fico%20d%20india%20in%20fiore.jpg",
    desc: "Un itinerario tra biodiversità e memoria: Pomodoro Fiaschetto, Melanzana Prosperina, Fico Dottato, Anguria Gialla Salentina e Grano Senatore Cappelli.",
    descEn:
      "A biodiversity trail celebrating rare Salento heritage crops: Fiaschetto tomato, Prosperina eggplant, Dottato fig, yellow watermelon, and Senatore Cappelli wheat.",
    prodotti: [
      "Pomodoro Fiaschetto",
      "Melanzana Prosperina",
      "Fico Dottato",
      "Anguria Gialla",
    ],
    tappe: [
      {
        nome: "Campi di Pomodoro Fiaschetto & Prosperina",
        nomeEn: "Fiaschetto Tomato & Prosperina Fields",
        tipo: "Orto custode",
        tipoEn: "Custodian farm",
        desc: "Alla scoperta delle varietà salentine recuperate dall'estinzione grazie agli agricoltori custodi.",
        descEn:
          "Discover heirloom Salento varieties rescued from extinction by local custodian farmers.",
        prodotti: ["Pomodoro Fiaschetto", "Melanzana Prosperina"],
      },
      {
        nome: "Frutteto del Fico Dottato & Fico d'India",
        nomeEn: "Dottato Fig & Prickly Pear Orchard",
        tipo: "Frutteto storico",
        tipoEn: "Heritage orchard",
        desc: "Tecniche tradizionali di essiccazione al sole e degustazione con mandorle salentine.",
        descEn: "Traditional sun-drying methods and tasting with local almonds.",
        prodotti: ["Fico Dottato", "Marmellata di Fico d'India"],
      },
    ],
  },
  {
    id: "via-dop",
    titolo: "Via delle DOP & IGP",
    titoloEn: "PDO & PGI Excellence Route",
    sottotitolo: "Qualità certificata e storia del territorio",
    sottotitoloEn: "Certified quality and territorial heritage",
    categoria: "dop",
    colore: "#3b6b82",
    lat: 39.987,
    lng: 18.102,
    durata: "3 ore",
    km: "6 km",
    difficolta: "Facile",
    difficoltaEn: "Easy",
    stagione: "Tutto l'anno",
    stagioneEn: "Year-round",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/20260404_132223.jpg",
    desc: "Itinerario tra i prodotti certificati DOP/IGP del Basso Salento e le eccellenze locali di Taviano raccontate dai loro disciplinari e dall'archivio storico.",
    descEn:
      "Explore certified PDO and PGI specialities of Southern Salento alongside Taviano's historical agricultural archive.",
    prodotti: ["Olio DOP Terre d'Otranto", "Vini DOC Salento", "Garofano di Taviano"],
    tappe: [
      {
        nome: "Degustazione Guidata DOP",
        nomeEn: "Guided PDO Sensory Tasting",
        tipo: "Consorzio & Produttori",
        tipoEn: "Consortium & Producers",
        desc: "Come leggere un'etichetta d'origine, riconoscere i marchi europei e premiare la filiera corta.",
        descEn:
          "Learn to read European origin labels and support transparent short supply chains.",
        prodotti: ["Olio DOP", "Conserve certificate"],
      },
    ],
  },
  {
    id: "via-inclusiva",
    titolo: "Via dei Sensi (Percorso Accessibile)",
    titoloEn: "The Sensory Trail (Accessible for All)",
    sottotitolo: "Natura lenta e accessibile · Ponte con Agri-Hub Inclusione",
    sottotitoloEn: "Calm accessible nature · Connected to Agri-Hub Inclusione",
    categoria: "lento",
    colore: "#2d5a47",
    lat: 39.97,
    lng: 18.08,
    durata: "2 ore",
    km: "1,5 km",
    difficolta: "Accessibile",
    difficoltaEn: "Accessible",
    stagione: "Tutto l'anno",
    stagioneEn: "Year-round",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/20260404_130240.jpg",
    desc: "Un percorso breve, pianeggiante e accogliente, pensato per famiglie, scuole e visitatori di tutte le età con stazioni dedicate a tatto, profumi e suoni della campagna.",
    descEn:
      "A short, flat, welcoming trail designed for families, schools, and visitors of all abilities featuring tactile, aromatic, and sound stations.",
    prodotti: ["Erbe aromatiche", "Terra rossa", "Frutti di stagione"],
    linkInclusione: true,
    thinglinkUrl: "https://www.thinglink.com/view/scene/2117671842851324390",
    tappe: [
      {
        nome: "Stazione della Terra & del Tatto",
        nomeEn: "Earth & Touch Station",
        tipo: "Stazione sensoriale",
        tipoEn: "Sensory station",
        desc: "Esplorazione tattile delle terre salentine e delle foglie mediterranee in un contesto calmo e senza barriere.",
        descEn:
          "Barrier-free tactile exploration of Salento soils and Mediterranean aromatic herbs.",
        prodotti: ["Rosmarino", "Salvia", "Pietra leccese"],
      },
      {
        nome: "Stazione dei Profumi & dei Suoni",
        nomeEn: "Scents & Soundscape Station",
        tipo: "Stazione sensoriale",
        tipoEn: "Sensory station",
        desc: "Ascolto lento del vento tra gli ulivi e riconoscimento degli aromi naturali di Taviano.",
        descEn:
          "Mindful listening to the breeze through olive trees and natural aroma discovery.",
        prodotti: ["Essenze naturali", "Garofano"],
      },
    ],
  },
  {
    id: "via-apicoltura",
    titolo: "Via del Miele & delle Api",
    titoloEn: "The Honey & Pollinators Trail",
    sottotitolo: "Apicoltura biologica e macchia mediterranea",
    sottotitoloEn: "Organic beekeeping & Mediterranean flora",
    categoria: "filiera",
    colore: "#c27d2e",
    lat: 39.995,
    lng: 18.09,
    durata: "2h 30",
    km: "5 km",
    difficolta: "Facile",
    difficoltaEn: "Easy",
    stagione: "Apr – Set",
    stagioneEn: "Apr – Sep",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/frutteto_360.jpg",
    desc: "Visita agli apiari biologici del Basso Salento e degustazione dei mieli del territorio: millefiori di macchia, agrumi, eucalipto e note floreali.",
    descEn:
      "Visit organic apiaries in Southern Salento and taste local honeys from citrus, wildflower, and Mediterranean scrub.",
    prodotti: ["Miele millefiori", "Miele di agrumi", "Cera d'api"],
    tappe: [
      {
        nome: "Apiario Biologico & Smielatura",
        nomeEn: "Organic Apiary & Honey Extraction",
        tipo: "Apiario didattico",
        tipoEn: "Educational apiary",
        desc: "Osservazione sicura delle arnie e degustazione di 5 mieli locali abbinati ai formaggi salentini.",
        descEn:
          "Safe beehive observation followed by a tasting of 5 local honeys paired with Salento cheeses.",
        prodotti: ["Miele crudo", "Polline locale"],
      },
    ],
  },
  {
    id: "via-orto",
    titolo: "Via dell'Orto Km0",
    titoloEn: "The Zero-Km Kitchen Garden Trail",
    sottotitolo: "Ortaggi biologici, GAS e cucina contadina",
    sottotitoloEn: "Organic vegetables & farm-to-table cooking",
    categoria: "slowfood",
    colore: "#3a6b48",
    lat: 39.982,
    lng: 18.06,
    durata: "2h 30",
    km: "3 km",
    difficolta: "Facile",
    difficoltaEn: "Easy",
    stagione: "Mar – Set",
    stagioneEn: "Mar – Sep",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/pero%20selvatico.jpg",
    desc: "Dagli orti biologici alle ricette della cucina povera salentina: come nasce una spesa locale trasparente dal campo alla tavola.",
    descEn:
      "From organic vegetable plots to traditional Salento home cooking: discover how transparent farm-to-table food works.",
    prodotti: ["Ortaggi bio di stagione", "Ricette salentine"],
    tappe: [
      {
        nome: "Orto Biologico & Cucina del Campo",
        nomeEn: "Organic Farm & Field Kitchen",
        tipo: "Azienda bio",
        tipoEn: "Organic farm",
        desc: "Raccolta degli ortaggi del giorno e preparazione di pittule, friselle e insalate estive salentine.",
        descEn:
          "Pick fresh seasonal vegetables and prepare traditional friselle and summer salads.",
        prodotti: ["Ortofrutta bio", "Friselle salentine"],
      },
    ],
  },
  {
    id: "via-sentieri",
    titolo: "Via dei Sentieri & Ecoterapia",
    titoloEn: "Ancient Country Lanes & Slow Walking",
    sottotitolo: "Dai fiori di Taviano al mare di Mancaversa",
    sottotitoloEn: "From Taviano's flowers to Mancaversa's Ionian coast",
    categoria: "lento",
    colore: "#5a7a4a",
    lat: 39.974,
    lng: 18.072,
    durata: "2 ore",
    km: "3 km",
    difficolta: "Accessibile",
    difficoltaEn: "Accessible",
    stagione: "Tutto l'anno",
    stagioneEn: "Year-round",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/20260404_130240.jpg",
    audioUrl:
      "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/Dai_fiori_agli_ombrelloni_in_quattro_scatti.m4a",
    youtubeId: "FnZjy9B6ihs",
    thinglinkUrl: "https://www.thinglink.com/view/scene/2117671842851324390",
    desc: "Cammino lento lungo le antiche trazzere messapiche tra muretti a secco Patrimonio UNESCO, spighe dorate e fichi secolari verso la costa di Marina di Mancaversa.",
    descEn:
      "Slow walking along ancient dry-stone lanes (UNESCO heritage), golden wheat fields, and centuries-old fig trees connecting Taviano to the Ionian coast of Marina di Mancaversa.",
    prodotti: ["Paesaggio UNESCO", "Audio-racconto del territorio", "Fichi & erbe"],
    tappe: [
      {
        nome: "La Trazzera — Sentiero della Memoria",
        nomeEn: "The Ancient Trazzera Lane",
        tipo: "Percorso storico",
        tipoEn: "Historic path",
        desc: "Antiche vie di transumanza percorse per secoli da contadini e greggi tra terra rossa e pietra calcarea.",
        descEn:
          "Centuries-old unpaved country lanes crossing red earth and limestone walls.",
        prodotti: ["Flora spontanea", "Storia rurale"],
      },
      {
        nome: "Muretti a Secco (Patrimonio UNESCO 2018)",
        nomeEn: "Dry-Stone Walls (UNESCO Heritage)",
        tipo: "Patrimonio culturale",
        tipoEn: "Cultural heritage",
        desc: "Costruiti senza malta, incastro paziente di pietra locale che custodisce microclima e biodiversità.",
        descEn:
          "Built without mortar through patient stone-fitting, sheltering local biodiversity.",
        prodotti: ["Architettura rurale"],
      },
      {
        nome: "Il Fico Secolare & Orizzonte Ionio",
        nomeEn: "Ancient Fig Tree & Ionian Horizon",
        tipo: "Sosta panoramica",
        tipoEn: "Scenic rest stop",
        desc: "Sosta all'ombra della chioma del fico con ascolto del podcast locale 'Dai fiori agli ombrelloni in quattro scatti'.",
        descEn:
          "Rest beneath the ancient fig canopy and listen to our local audio story connecting flower farms to the sea.",
        prodotti: ["Fico dottato", "Podcast locale"],
      },
    ],
  },
];
