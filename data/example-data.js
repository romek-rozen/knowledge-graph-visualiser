const EXAMPLE_DATA = {
  "title": "Graf wiedzy: Zielona Góra",
  "categories": {
    "city": { "label": "Miasto", "color": "#4CAF50" },
    "admin": { "label": "Jednostka administracyjna", "color": "#2196F3" },
    "person": { "label": "Osoba", "color": "#FF9800" },
    "country": { "label": "Kraj", "color": "#9C27B0" },
    "geography": { "label": "Geografia", "color": "#795548" },
    "twin_city": { "label": "Miasto partnerskie", "color": "#00BCD4" }
  },
  "nodes": [
    { "id": "zielona_gora", "label": "Zielona Góra", "category": "city", "description": "Miasto na prawach powiatu w Polsce, jedna z dwóch stolic województwa lubuskiego. Populacja ok. 140 000 mieszkańców." },
    { "id": "polska", "label": "Polska", "category": "country", "description": "Kraj w Europie Środkowej, do którego należy Zielona Góra." },
    { "id": "europa", "label": "Europa", "category": "geography", "description": "Kontynent, na którym położona jest Zielona Góra." },
    { "id": "lubuskie", "label": "Województwo Lubuskie", "category": "admin", "description": "Województwo w zachodniej Polsce, którego jedną ze stolic jest Zielona Góra." },
    { "id": "pabierowski", "label": "Marcin Pabierowski", "category": "person", "description": "Obecny prezydent Zielonej Góry od 7 maja 2024 roku." },
    { "id": "kubicki", "label": "Janusz Kubicki", "category": "person", "description": "Były prezydent Zielonej Góry w latach 2006-2024." },
    { "id": "cottbus", "label": "Cottbus", "category": "twin_city", "description": "Miasto partnerskie w Niemczech, umowa od 1992 roku." },
    { "id": "troyes", "label": "Troyes", "category": "twin_city", "description": "Miasto partnerskie we Francji, najstarsza umowa partnerska od 1970 roku." },
    { "id": "nitra", "label": "Nitra", "category": "twin_city", "description": "Miasto partnerskie na Słowacji, umowa od 1992 roku." },
    { "id": "wuxi", "label": "Wuxi", "category": "twin_city", "description": "Miasto partnerskie w Chinach, umowa od 2008 roku." },
    { "id": "ivano_frankivsk", "label": "Iwano-Frankiwsk", "category": "twin_city", "description": "Miasto partnerskie na Ukrainie, umowa od 2016 roku." },
    { "id": "laquila", "label": "L'Aquila", "category": "twin_city", "description": "Miasto partnerskie we Włoszech, umowa od 1996 roku." },
    { "id": "helmond", "label": "Helmond", "category": "twin_city", "description": "Miasto partnerskie w Holandii, umowa od 1996 roku." },
    { "id": "zittau", "label": "Zittau", "category": "twin_city", "description": "Miasto partnerskie w Niemczech, umowa od 2010 roku." }
  ],
  "links": [
    { "source": "zielona_gora", "target": "polska", "label": "należy do" },
    { "source": "zielona_gora", "target": "europa", "label": "położone w" },
    { "source": "zielona_gora", "target": "lubuskie", "label": "w województwie" },
    { "source": "zielona_gora", "target": "lubuskie", "label": "jest stolicą" },
    { "source": "pabierowski", "target": "zielona_gora", "label": "prezydent" },
    { "source": "kubicki", "target": "zielona_gora", "label": "były prezydent" },
    { "source": "zielona_gora", "target": "cottbus", "label": "miasto partnerskie" },
    { "source": "zielona_gora", "target": "troyes", "label": "miasto partnerskie" },
    { "source": "zielona_gora", "target": "nitra", "label": "miasto partnerskie" },
    { "source": "zielona_gora", "target": "wuxi", "label": "miasto partnerskie" },
    { "source": "zielona_gora", "target": "ivano_frankivsk", "label": "miasto partnerskie" },
    { "source": "zielona_gora", "target": "laquila", "label": "miasto partnerskie" },
    { "source": "zielona_gora", "target": "helmond", "label": "miasto partnerskie" },
    { "source": "zielona_gora", "target": "zittau", "label": "miasto partnerskie" },
    { "source": "lubuskie", "target": "polska", "label": "część" }
  ]
};

const NEW_GRAPH = {
    title: "Nowy Graf Wiedzy",
    categories: {
        main: { label: "Główne", color: "#667eea" },
        secondary: { label: "Drugorzędne", color: "#f093fb" }
    },
    nodes: [
        { id: "node1", label: "Węzeł 1", category: "main", description: "Opis węzła 1" },
        { id: "node2", label: "Węzeł 2", category: "secondary", description: "Opis węzła 2" }
    ],
    links: [
        { source: "node1", target: "node2", label: "powiązany z" }
    ]
};
