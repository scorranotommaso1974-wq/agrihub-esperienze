export interface CultivarStorica {
  id: string;
  nome: string;
  nomeEn: string;
  latino: string;
  stato: "A rischio" | "Slow Food" | "Autoctona" | "Dimenticata";
  statoEn: string;
  descrizione: string;
  descrizioneEn: string;
  acqua: string;
  raccolta: string;
  propagazione: string;
  foto: string;
}

export const CULTIVAR_STORICHE: CultivarStorica[] = [
  {
    id: "pera-santanna",
    nome: "Pera di Sant'Anna",
    nomeEn: "St. Anna Heritage Pear",
    latino: "Pyrus communis",
    stato: "A rischio",
    statoEn: "At risk",
    descrizione:
      "La pera più antica del Salento: matura intorno al 26 luglio, resiste alla siccità estiva e sprigiona un profumo intenso ormai scomparso dai mercati industriali.",
    descrizioneEn:
      "Salento's oldest pear cultivar: ripening around July 26, drought-tolerant with an intense aroma rarely found in modern markets.",
    acqua: "Basso",
    raccolta: "Fine Luglio",
    propagazione: "Innesto su cotogno",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/immagini-ricette/download%20(22).jpg",
  },
  {
    id: "pomodoro-fiaschetto",
    nome: "Pomodoro Fiaschetto",
    nomeEn: "Fiaschetto Heirloom Tomato",
    latino: "Solanum lycopersicum",
    stato: "Slow Food",
    statoEn: "Slow Food",
    descrizione:
      "Forma allungata, polpa densa e dolce: Presidio Slow Food e base delle conserve estive e delle friselle della tradizione di Taviano.",
    descrizioneEn:
      "Elongated, dense and naturally sweet: a Slow Food Presidium tomato at the heart of Taviano's summer preserves and friselle.",
    acqua: "Medio-basso",
    raccolta: "Luglio – Agosto",
    propagazione: "Semenzaio (Marzo)",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/immagini-ricette/download%20(23).jpg",
  },
  {
    id: "oliva-cellina",
    nome: "Oliva Cellina di Nardò",
    nomeEn: "Cellina di Nardò Olive",
    latino: "Olea europaea",
    stato: "Autoctona",
    statoEn: "Native cultivar",
    descrizione:
      "Cultivar identitaria del Salento da cui nasce l'olio DOP Terre d'Otranto e le olive nere in salamoia della cucina contadina.",
    descrizioneEn:
      "Iconic native Salento olive behind Terre d'Otranto PDO olive oil and traditional cured table olives.",
    acqua: "Molto basso",
    raccolta: "Ottobre – Novembre",
    propagazione: "Talea autunnale",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/immagini-ricette/download%20(24).jpg",
  },
  {
    id: "fico-dottato",
    nome: "Fico Dottato di Puglia",
    nomeEn: "Dottato Fig of Apulia",
    latino: "Ficus carica",
    stato: "Slow Food",
    statoEn: "Slow Food",
    descrizione:
      "Il fico dell'essiccazione tradizionale al sole, farcito con mandorle e scorza di limone nelle feste invernali salentine.",
    descrizioneEn:
      "Traditional sun-dried fig stuffed with local almonds and citrus zest during Salento winter celebrations.",
    acqua: "Bassissimo",
    raccolta: "Agosto – Settembre",
    propagazione: "Talea estiva",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/immagini-ricette/download%20(25).jpg",
  },
  {
    id: "melanzana-prosperina",
    nome: "Melanzana Prosperina",
    nomeEn: "Prosperina Striped Eggplant",
    latino: "Solanum melongena",
    stato: "A rischio",
    statoEn: "At risk",
    descrizione:
      "Tonda, striata di viola e bianco, dal gusto delicatissimo senza amaro. Quasi scomparsa dagli anni '80, oggi tutelata dagli agricoltori custodi.",
    descrizioneEn:
      "Round, violet-and-white striped eggplant with a delicate, non-bitter flavour — rescued from near-extinction by custodian growers.",
    acqua: "Medio",
    raccolta: "Luglio – Settembre",
    propagazione: "Semenzaio (Febbraio)",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/immagini-ricette/download%20(26).jpg",
  },
  {
    id: "uva-negramaro",
    nome: "Uva Negramaro",
    nomeEn: "Negramaro Heritage Grape",
    latino: "Vitis vinifera",
    stato: "Autoctona",
    statoEn: "Native cultivar",
    descrizione:
      "Il vitigno simbolo del Basso Salento, allevato ad alberello tra terra rossa e brezza marina per vini rossi e rosati identitari.",
    descrizioneEn:
      "Southern Salento's signature red grape, grown on traditional bush vines between red earth and Ionian sea breezes.",
    acqua: "Basso",
    raccolta: "Settembre – Ottobre",
    propagazione: "Barbatella",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/immagini-ricette/download%20(27).jpg",
  },
  {
    id: "sorbo",
    nome: "Sorbo Salentino",
    nomeEn: "Service Tree (Sorbo)",
    latino: "Sorbus domestica",
    stato: "Dimenticata",
    statoEn: "Forgotten fruit",
    descrizione:
      "Albero longevo delle campagne salentine dai frutti antichi dolce-aciduli maturati sulla paglia in autunno.",
    descrizioneEn:
      "Long-lived Mediterranean orchard tree producing ancient sweet-tart fruits ripened in autumn.",
    acqua: "Molto basso",
    raccolta: "Settembre – Ottobre",
    propagazione: "Seme o innesto",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/immagini-ricette/download%20(28).jpg",
  },
  {
    id: "azzeruolo",
    nome: "Azzeruolo",
    nomeEn: "Azarole Hawthorn",
    latino: "Crataegus azarolus",
    stato: "A rischio",
    statoEn: "Rare",
    descrizione:
      "Piccolo frutto rosso o giallo croccante citato nei trattati botanici ottocenteschi del Salento e nella toponomastica locale.",
    descrizioneEn:
      "Crisp ruby or golden fruit documented in 19th-century Salento botanical records and local place names.",
    acqua: "Basso",
    raccolta: "Agosto – Settembre",
    propagazione: "Seme",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/Crataegus_azarolus_Frucht.jpg",
  },
  {
    id: "melograno",
    nome: "Melograno Salentino",
    nomeEn: "Salento Pomegranate",
    latino: "Punica granatum",
    stato: "Autoctona",
    statoEn: "Native cultivar",
    descrizione:
      "Simbolo mediterraneo di fertilità presente nei giardini delle masserie da millenni, straordinariamente resistente al caldo estivo.",
    descrizioneEn:
      "Ancient symbol of Mediterranean abundance thriving in masseria courtyards with minimal water.",
    acqua: "Molto basso",
    raccolta: "Ottobre – Novembre",
    propagazione: "Talea primaverile",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/download%20(31).jpg",
  },
  {
    id: "mandorlo",
    nome: "Mandorlo Salentino",
    nomeEn: "Salento Heirloom Almond",
    latino: "Prunus dulcis",
    stato: "Autoctona",
    statoEn: "100+ varieties",
    descrizione:
      "Oltre 100 varietà autoctone censite nel Salento: fiorisce già a febbraio tingendo di bianco e rosa le campagne del Basso Salento.",
    descrizioneEn:
      "Over 100 native varieties catalogued across Salento, blooming in February across dry-stone countrysides.",
    acqua: "Bassissimo",
    raccolta: "Agosto – Settembre",
    propagazione: "Innesto / talea",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/images%20(2).jpg",
  },
  {
    id: "giuggiolo",
    nome: "Giuggiolo",
    nomeEn: "Mediterranean Jujube",
    latino: "Ziziphus jujuba",
    stato: "Dimenticata",
    statoEn: "Heritage fruit",
    descrizione:
      "Frutto dolce simile al dattero, ricco di vitamina C, resistentissimo su terreni aridi e rocciosi vicino ai muretti a secco.",
    descrizioneEn:
      "Sweet date-like fruit rich in vitamin C, thriving on arid limestone soils along dry-stone walls.",
    acqua: "Bassissimo",
    raccolta: "Settembre – Ottobre",
    propagazione: "Pollone radicale",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/download%20(30).jpg",
  },
  {
    id: "nespolo",
    nome: "Nespolo Comune",
    nomeEn: "Medlar (Nespolo)",
    latino: "Mespilus germanica",
    stato: "Dimenticata",
    statoEn: "Forgotten fruit",
    descrizione:
      "Presente nei cortili di ogni masseria fino agli anni '60: fioritura bianca primaverile e frutti autunnali ammezziti sulla paglia.",
    descrizioneEn:
      "Once a staple of every Salento masseria courtyard, with spring blossoms and autumn bletted fruits.",
    acqua: "Basso",
    raccolta: "Ottobre – Novembre",
    propagazione: "Innesto",
    foto: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/download%20(29).jpg",
  },
];
