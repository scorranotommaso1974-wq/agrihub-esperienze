export interface RicettaSalentina {
  id: string;
  titolo: string;
  titoloEn: string;
  prodottiChiave: string[];
  produttore: string;
  tempo: string;
  difficolta: string;
  difficoltaEn: string;
  descrizione: string;
  descrizioneEn: string;
  ingredienti: string[];
  ingredientiEn: string[];
  passaggi: string[];
  passaggiEn: string[];
  segretoProduttore: string;
  segretoProduttoreEn: string;
  pratoEdibile?: boolean;
  videoUrl?: string;
}

export const PRODOTTI_FILTRO_RICETTE = [
  { id: "Patata Sieglinde DOP", it: "Patata Sieglinde DOP", en: "Sieglinde Potato" },
  { id: "Carota di Sant'Ippazio", it: "Carota di Sant'Ippazio", en: "Sant'Ippazio Carrot" },
  { id: "Cavolo Mugnulo", it: "Cavolo Mugnulo", en: "Mugnulo Cabbage" },
  { id: "Erbe di Campo (Prati Edibili)", it: "Erbe di Campo (Prati Edibili)", en: "Edible Field Greens" },
  { id: "Grano & Frisella", it: "Grano & Frisella", en: "Wheat & Frisella" },
  { id: "Olio EVO", it: "Olio EVO", en: "Extra Virgin Olive Oil" },
  { id: "Pomodoro Salentino", it: "Pomodoro Salentino", en: "Salento Tomato" },
  { id: "Melanzana Viola", it: "Melanzana Viola", en: "Purple Eggplant" },
  { id: "Albicocche & Fico d'India", it: "Albicocche & Fico d'India", en: "Apricots & Prickly Pear" },
] as const;

export const RICETTE_SALENTINE: RicettaSalentina[] = [
  {
    id: "fave-e-cicorie",
    titolo: "Fae e Fogghie · Purè di Fave & Cicorie di Campo",
    titoloEn: "Salento Fava Bean Purée & Field Chicory (Fae e Fogghie)",
    prodottiChiave: ["Erbe di Campo (Prati Edibili)", "Olio EVO"],
    produttore: "Prati Edibili Coltivati · Mercato di Taviano",
    tempo: "45 min",
    difficolta: "Facile",
    difficoltaEn: "Easy",
    descrizione:
      "La regina indiscussa della tavola salentina: crema vellutata di fave decorticate locali sposata con l'amaro gentile delle cicorie di campo coltivate o raccolte in uscita guidata, completata con olio EVO a crudo.",
    descrizioneEn:
      "The undisputed icon of Salento peasant cuisine: velvety dried fava bean purée paired with gently bitter cultivated field chicory and drizzled with cold-pressed EVO olive oil.",
    ingredienti: [
      "400 g Fave secche decorticate salentine",
      "600 g Cicorie di campo tracciate (cicureddhe coltivate)",
      "1 Patata piccola (per cremosità naturale)",
      "Olio EVO del Basso Salento, sale, pane tostato",
    ],
    ingredientiEn: [
      "400 g Salento split dried fava beans",
      "600 g traced cultivated field chicory",
      "1 small potato (for silky texture)",
      "Southern Salento EVO olive oil, salt, toasted bread",
    ],
    passaggi: [
      "Metti in ammollo le fave per 6–8 ore, poi cuocile lentamente a fiamma bassa con poca acqua e la patata finché diventano una crema morbida (senza frullatore, girando col cucchiaio di legno).",
      "Lessa a parte le cicorie di campo ben lavate in acqua leggermente salata per 8–10 minuti e scolale bene.",
      "Servi metà piatto con il purè caldo di fave, metà con le cicorie e un giro generoso di olio EVO a crudo.",
    ],
    passaggiEn: [
      "Soak fava beans for 6–8 hours, then simmer slowly with little water and the potato until they break down into a smooth purée.",
      "Boil washed field chicory in lightly salted water for 8–10 minutes and drain well.",
      "Plate half warm purée and half greens side by side, finishing with generous raw EVO olive oil.",
    ],
    segretoProduttore:
      "Usa solo cicorie coltivate da produttori locali o verificate da un botanico: le foglie giovani hanno un aroma erbaceo dolce che equilibra perfettamente la crema di fave.",
    segretoProduttoreEn:
      "Always source traced farm-grown field chicory or greens verified on a guided botanical walk — young tender leaves balance the rich fava cream.",
    pratoEdibile: true,
  },
  {
    id: "paparina-nfucata",
    titolo: "Paparina 'nfucata · Rosolaccio Stufato con Olive & Capperi",
    titoloEn: "Braised Salento Poppy Greens with Black Olives (Paparina 'nfucata)",
    prodottiChiave: ["Erbe di Campo (Prati Edibili)", "Olio EVO"],
    produttore: "Agricoltori Custodi & Prati Edibili · Salento",
    tempo: "25 min",
    difficolta: "Facile",
    difficoltaEn: "Easy",
    descrizione:
      "Antichissima ricetta della fitoalimurgia salentina a base di foglie tenere di papavero da campo (coltivate in aiuole didattiche o certificate da esperti), stufate coperte ('nfucate') con olive nere celline e olio EVO.",
    descrizioneEn:
      "An ancient Salento culinary treasure using tender cultivated field-poppy leaves gently braised under a lid ('nfucate') with black olives and EVO olive oil.",
    ingredienti: [
      "600 g Foglie tenere di Paparina (rosolaccio da prato edibile tracciato)",
      "100 g Olive nere salentine (Cellina di Nardò)",
      "1 cucchiaio capperi dissalati, 1 spicchio d'aglio",
      "Olio EVO DOP, peperoncino dolce o piccante",
    ],
    ingredientiEn: [
      "600 g tender traced field-poppy greens (paparina)",
      "100 g Salento black olives",
      "1 tbsp rinsed capers, 1 garlic clove",
      "PDO EVO olive oil, mild or hot chilli",
    ],
    passaggi: [
      "Lava accuratamente le foglie tenere di paparina e lasciale leggermente umide.",
      "In un tegame largo scalda olio EVO con aglio intero e olive nere, poi unisci la paparina, i capperi e copri subito con il coperchio.",
      "Lascia stufare dolcemente per 12–15 minuti senza aggiungere acqua, finché le foglie risultano morbide e saporite.",
    ],
    passaggiEn: [
      "Wash the tender poppy leaves thoroughly and leave a little water clinging to them.",
      "Warm EVO oil in a wide pan with whole garlic and black olives, add greens and capers, and cover tightly.",
      "Braise gently for 12–15 minutes in their own moisture until silky and aromatic.",
    ],
    segretoProduttore:
      "La paparina va scelta sempre da filiera sicura (prati edibili coltivati o uscite guidate da esperti botanici): in padella coperta conserva tutto il profumo della primavera salentina.",
    segretoProduttoreEn:
      "Always buy traced cultivated paparina or gather only with a certified botanist — covered braising locks in its sweet spring aroma.",
    pratoEdibile: true,
  },
  {
    id: "borragine-finocchietto-salento",
    titolo: "Orecchiette & Frittata Rustica con Borragine e Finocchietto",
    titoloEn: "Rustic Pasta or Frittata with Cultivated Borage & Wild Fennel",
    prodottiChiave: ["Erbe di Campo (Prati Edibili)", "Olio EVO"],
    produttore: "Aiuole Sensoriali & Orti Didattici · Taviano",
    tempo: "30 min",
    difficolta: "Facile",
    difficoltaEn: "Easy",
    descrizione:
      "Due erbe aromatiche simbolo dei prati edibili coltivati del Salento: la borragine (dal profumo fresco di cetriolo) e il finocchietto, perfetti per condire la pasta fresca o preparare una frittata contadina.",
    descrizioneEn:
      "Two signature herbs of Salento's cultivated edible meadows: cucumber-scented borage and fragrant fennel fronds, wonderful tossed with pasta or folded into a rustic frittata.",
    ingredienti: [
      "300 g Foglie tenere di borragine da orto/prato coltivato",
      "1 mazzetto di finocchietto (da filiera certificata)",
      "4 uova fresche di masseria (oppure 320 g orecchiette)",
      "Olio EVO, ricotta forte o pecorino, pepe nero",
    ],
    ingredientiEn: [
      "300 g farm-grown borage leaves",
      "1 bunch farm-grown fennel fronds",
      "4 free-range farm eggs (or 320 g orecchiette)",
      "EVO olive oil, aged pecorino, black pepper",
    ],
    passaggi: [
      "Sbollenta brevemente borragine e finocchietto per 4 minuti in acqua salata (la cottura elimina la peluria naturale della borragine).",
      "Strizza bene le erbe, tritale grossolanamente e ripassale in padella con un filo d'olio EVO.",
      "Aggiungi le uova sbattute con pecorino per una frittata dorata, oppure salta direttamente le orecchiette al dente.",
    ],
    passaggiEn: [
      "Blanch borage and fennel for 4 minutes in salted water (blanching softens borage's fine fuzz).",
      "Squeeze dry, chop roughly, and sauté briefly in EVO olive oil.",
      "Pour in whisked eggs and pecorino for a golden frittata, or toss directly with al dente orecchiette.",
    ],
    segretoProduttore:
      "Attenzione: in natura alcune piante tossiche (come la mandragola o la cicuta) possono somigliare a borragine e finocchietto! Usa sempre erbe coltivate nei prati edibili controllati o riconosciute da un botanico.",
    segretoProduttoreEn:
      "Safety note: toxic wild lookalikes exist for both borage and fennel! Always use farm-cultivated edible meadow herbs or expert-verified greens.",
    pratoEdibile: true,
  },
  {
    id: "pitta-patate-sieglinde",
    titolo: "Pitta di Patate Sieglinde alla Salentina",
    titoloEn: "Salento Sieglinde Potato Pie (Pitta di Patate)",
    prodottiChiave: ["Patata Sieglinde DOP", "Pomodoro Salentino", "Olio EVO"],
    produttore: "Az. Agricola Colaianni · Taviano",
    tempo: "50 min",
    difficolta: "Facile",
    difficoltaEn: "Easy",
    descrizione:
      "Il piatto conviviale delle famiglie salentine: due strati soffici di Patata Sieglinde schiacciata che racchiudono un ripieno profumato di pomodoro locale, cipolla, olive e capperi.",
    descrizioneEn:
      "Salento's beloved family comfort dish: two soft layers of golden Sieglinde potato mash filled with slow-cooked tomatoes, sweet onions, olives, and capers.",
    ingredienti: [
      "1 kg Patate Sieglinde di Taviano",
      "350 g Pomodori salentini maturi",
      "1 Cipolla rossa, olive nere, capperi",
      "Olio EVO del Salento, origano, pangrattato",
    ],
    ingredientiEn: [
      "1 kg Taviano Sieglinde potatoes",
      "350 g ripe Salento tomatoes",
      "1 red onion, black olives, capers",
      "Salento EVO olive oil, oregano, breadcrumbs",
    ],
    passaggi: [
      "Lessa le Patate Sieglinde con la buccia sottile, pelale calde e schiacciale con un filo di olio EVO e un pizzico di sale.",
      "Prepara la 'pizzaiola' stufando dolcemente cipolla, pomodori a pezzi, olive denocciolate e capperi.",
      "Stendi metà impasto in teglia unta, aggiungi il ripieno, chiudi con il resto delle patate, spolvera di pangrattato e inforna a 190°C per 30 minuti.",
    ],
    passaggiEn: [
      "Boil Sieglinde potatoes skin-on, peel while warm, and mash with a drizzle of olive oil and salt.",
      "Simmer sliced onions, chopped tomatoes, pitted olives, and capers until thick and fragrant.",
      "Layer half the mash in an oiled tin, spoon in the filling, cover with remaining mash, dust with breadcrumbs, and bake at 190°C for 30 minutes.",
    ],
    segretoProduttore:
      "La Patata Sieglinde di terra rossa è naturalmente cremosa: non serve aggiungere burro né latte!",
    segretoProduttoreEn:
      "Red-soil Sieglinde potatoes are naturally velvety — you never need butter or milk!",
  },
  {
    id: "orecchiette-mugnuli",
    titolo: "Orecchiette & Mugnuli Saltati all'Olio EVO",
    titoloEn: "Handmade Orecchiette with Heirloom Mugnulo Cabbage",
    prodottiChiave: ["Cavolo Mugnulo", "Olio EVO"],
    produttore: "Produttori Ortofrutta · Mercato di Taviano",
    tempo: "25 min",
    difficolta: "Facile",
    difficoltaEn: "Easy",
    descrizione:
      "Ricetta contadina invernale che valorizza il Cavolo Mugnulo (PAT), dal gusto più dolce e delicato rispetto alle cime di rapa.",
    descrizioneEn:
      "Traditional winter farmhouse pasta starring Salento's sweet heirloom Mugnulo cabbage, gentler and more aromatic than turnip tops.",
    ingredienti: [
      "400 g Orecchiette di grano duro",
      "500 g Cavolo Mugnulo salentino pulito",
      "2 spicchi d'aglio, peperoncino locale",
      "4 cucchiai Olio EVO DOP, cacioricotta grattugiata",
    ],
    ingredientiEn: [
      "400 g durum wheat orecchiette",
      "500 g cleaned Salento Mugnulo cabbage",
      "2 garlic cloves, local chilli",
      "4 tbsp PDO EVO olive oil, grated cacioricotta",
    ],
    passaggi: [
      "Lessa il Cavolo Mugnulo in acqua salata bollente per 6 minuti, poi cala le orecchiette nella stessa pentola.",
      "In padella ampia scalda olio EVO, aglio schiacciato e un pizzico di peperoncino.",
      "Scola pasta e mugnuli al dente, manteca in padella con un mestolino d'acqua di cottura e servi con cacioricotta.",
    ],
    passaggiEn: [
      "Blanch Mugnulo cabbage in salted boiling water for 6 minutes, then cook the orecchiette in the very same pot.",
      "Warm EVO olive oil gently with crushed garlic and a pinch of chilli in a wide skillet.",
      "Toss pasta and cabbage together with a splash of cooking water and finish with grated cacioricotta.",
    ],
    segretoProduttore:
      "Raccogli il Mugnulo dopo le prime notti fresche d'autunno: le foglie diventano dolcissime e tenere.",
    segretoProduttoreEn:
      "Harvested after the first cool autumn nights, Mugnulo leaves turn remarkably sweet and tender.",
  },
  {
    id: "frisella-contadina-olio",
    titolo: "Frisella Contadina · Pomodoro Scattone & Olio Nuovo",
    titoloEn: "Artisanal Frisella with Crushed Salento Tomato & New Olive Oil",
    prodottiChiave: ["Grano & Frisella", "Pomodoro Salentino", "Olio EVO"],
    produttore: "Az. Agricola Margari · Taviano",
    tempo: "10 min",
    difficolta: "Facilissima",
    difficoltaEn: "Very Easy",
    descrizione:
      "Il simbolo dell'estate salentina: pane biscottato di grano locale 'sponzato' in acqua fresca, strofinato con pomodoro maturo e condito con olio EVO e origano.",
    descrizioneEn:
      "Salento's iconic summer bite: twice-baked wheat bread briefly dipped in cool water, rubbed with sun-ripened tomato, and drenched in olive oil and wild oregano.",
    ingredienti: [
      "4 Friselle di grano duro o orzo locale",
      "6 Pomodori salentini maturi tagliati a metà",
      "Olio EVO del Basso Salento",
      "Origano selvatico, sale marino, basilico fresco",
    ],
    ingredientiEn: [
      "4 local durum wheat or barley friselle",
      "6 ripe Salento tomatoes, halved",
      "Southern Salento EVO olive oil",
      "Wild oregano, sea salt, fresh basil",
    ],
    passaggi: [
      "Immergi velocemente la frisella in acqua fresca per 5–8 secondi (deve restare croccante al centro!).",
      "Strofina energicamente metà pomodoro sulla superficie porosa, poi aggiungi i pomodori a tocchetti.",
      "Condisci con sale, origano profumato e un generoso filo di olio EVO a crudo.",
    ],
    passaggiEn: [
      "Dip each frisella into cool water for just 5–8 seconds so the centre stays crisp.",
      "Rub halved tomatoes directly onto the rough surface, then top with diced tomatoes.",
      "Season with sea salt, wild oregano, and a generous pour of extra virgin olive oil.",
    ],
    segretoProduttore:
      "Il segreto è la 'sponzatura' lampo: la frisella non va mai lasciata in ammollo, altrimenti perde la sua croccantezza.",
    segretoProduttoreEn:
      "The secret is a quick splash — never soak the frisella or it loses its signature crunch.",
  },
  {
    id: "carota-santippazio-agrodolce",
    titolo: "Carote di Sant'Ippazio Glassate al Miele & Origano",
    titoloEn: "Honey & Wild Oregano Glazed Sant'Ippazio Carrots",
    prodottiChiave: ["Carota di Sant'Ippazio", "Olio EVO"],
    produttore: "Agricoltori Custodi · Taviano & Tiggiano",
    tempo: "25 min",
    difficolta: "Facile",
    difficoltaEn: "Easy",
    descrizione:
      "Contorno croccante e coloratissimo che esalta le sfumature viola e giallo-arancio della storica Carota di Sant'Ippazio (PAT).",
    descrizioneEn:
      "A vibrant roasted side dish celebrating the striking purple-and-gold colours of Salento's heirloom Sant'Ippazio carrots.",
    ingredienti: [
      "600 g Carote di Sant'Ippazio (PAT) con il ciuffo",
      "3 cucchiai Olio EVO, 1 cucchiaio miele di timo salentino",
      "Origano, scorza di limone non trattato, sale marino",
    ],
    ingredientiEn: [
      "600 g heirloom Sant'Ippazio carrots",
      "3 tbsp EVO olive oil, 1 tbsp Salento thyme honey",
      "Oregano, organic lemon zest, sea salt",
    ],
    passaggi: [
      "Spazzola bene le carote senza pelarle (la buccia viola è ricca di antociani!) e tagliale a metà per il lungo.",
      "Disponile su teglia con olio EVO, miele, origano e sale, quindi cuoci a 200°C per 18–20 minuti.",
      "Completa con scorza di limone grattugiata a crudo e servi tiepide.",
    ],
    passaggiEn: [
      "Scrub carrots gently without peeling (the purple skin holds rich antioxidants!) and halve lengthwise.",
      "Toss with EVO oil, honey, oregano, and salt, then roast at 200°C for 18–20 minutes.",
      "Finish with fresh lemon zest and serve warm.",
    ],
    segretoProduttore:
      "Non pelare mai la Carota di Sant'Ippazio: lavala solo con acqua fresca per conservare colore viola e aroma terroso.",
    segretoProduttoreEn:
      "Never peel Sant'Ippazio carrots — a gentle rinse preserves both their purple pigments and aroma.",
  },
  {
    id: "parmigiana-melanzana-viola",
    titolo: "Parmigiana Leggera di Melanzana Viola Salentina",
    titoloEn: "Light Salento Heirloom Purple Eggplant Parmigiana",
    prodottiChiave: ["Melanzana Viola", "Pomodoro Salentino", "Olio EVO"],
    produttore: "Az. Agricola Margari · Taviano",
    tempo: "45 min",
    difficolta: "Media",
    difficoltaEn: "Medium",
    descrizione:
      "Grazie alla polpa dolce e priva di amaro della Melanzana Viola salentina, questa parmigiana riesce deliziosa anche grigliata senza frittura.",
    descrizioneEn:
      "Thanks to the naturally sweet, non-bitter flesh of Salento's purple eggplant, this parmigiana shines grilled with zero deep-frying.",
    ingredienti: [
      "3 Melanzane viola salentine",
      "500 ml Salsa di pomodoro artigianale",
      "Basilico fresco, mozzarella o caciocavallo, olio EVO",
    ],
    ingredientiEn: [
      "3 Salento heirloom purple eggplants",
      "500 ml artisanal tomato passata",
      "Fresh basil, local mozzarella or caciocavallo, EVO oil",
    ],
    passaggi: [
      "Taglia le melanzane a fette di mezzo centimetro e grigliale leggermente su piastra rovente.",
      "Alterna in teglia strati di salsa al basilico, melanzane grigliate e formaggio a cubetti.",
      "Inforna a 185°C per 25 minuti e lascia riposare 10 minuti prima di tagliare.",
    ],
    passaggiEn: [
      "Slice eggplants into 5 mm rounds and char briefly on a hot griddle.",
      "Layer basil tomato passata, grilled eggplant, and diced local cheese in a baking dish.",
      "Bake at 185°C for 25 minutes and rest 10 minutes before serving.",
    ],
    segretoProduttore:
      "La melanzana viola raccolta al mattino presto non ha bisogno di spurgare sotto sale!",
    segretoProduttoreEn:
      "Morning-picked purple eggplants are so sweet they never need salting to draw out bitterness!",
  },
  {
    id: "confettura-albicocche-fico-india",
    titolo: "Composta del Sole · Albicocche Salentine o Fico d'India",
    titoloEn: "Sun Compote · Salento Apricots or Prickly Pear",
    prodottiChiave: ["Albicocche & Fico d'India"],
    produttore: "Az. Agricola Sarcinella & Progetto Agropia",
    tempo: "35 min",
    difficolta: "Facile",
    difficoltaEn: "Easy",
    descrizione:
      "Una composta profumata con pochissimo zucchero per colazioni genuine o da abbinare ai formaggi pecorini salentini.",
    descrizioneEn:
      "A fragrant low-sugar orchard compote ideal for rustic breakfasts or paired with aged Salento pecorino.",
    ingredienti: [
      "1 kg Albicocche salentine mature (oppure polpa di Fico d'India passata)",
      "250 g Zucchero di canna o miele locale",
      "Succo di 1 limone non trattato",
    ],
    ingredientiEn: [
      "1 kg ripe Salento apricots (or strained prickly pear pulp)",
      "250 g cane sugar or local honey",
      "Juice of 1 organic lemon",
    ],
    passaggi: [
      "Taglia la frutta a pezzetti (per il fico d'India passala prima al passaverdure per togliere i semini).",
      "Cuoci a fiamma dolce con succo di limone e zucchero mescolando per 25–30 minuti finché si addensa.",
      "Invasa a caldo in barattoli sterilizzati e conserva in dispensa.",
    ],
    passaggiEn: [
      "Chop the fruit (for prickly pears, press through a food mill first to remove seeds).",
      "Simmer gently with lemon juice and sugar for 25–30 minutes until glossy.",
      "Pour hot into sterilized jars and seal.",
    ],
    segretoProduttore:
      "La frutta raccolta matura sull'albero a Taviano permette di dimezzare lo zucchero rispetto alle ricette industriali.",
    segretoProduttoreEn:
      "Tree-ripened Taviano fruit is naturally so sweet you can cut sugar in half.",
    videoUrl: "https://www.youtube.com/embed/sQS-tyLSX_A",
  },
];
