const EXAMPLE_DATA = 
{
  "title": "Roman Rozenberger - Specjalista SEO, Google Ads, AI i Automatyzacji",
  "categories": {
    "person": {
      "label": "Osoby",
      "color": "#667eea"
    },
    "organization": {
      "label": "Organizacje i firmy",
      "color": "#00b894"
    },
    "service": {
      "label": "Usługi",
      "color": "#fdcb6e"
    },
    "tool": {
      "label": "Narzędzia i technologie",
      "color": "#e17055"
    },
    "event": {
      "label": "Wydarzenia",
      "color": "#764ba2"
    },
    "concept": {
      "label": "Koncepty i dziedziny",
      "color": "#636e72"
    },
    "location": {
      "label": "Lokalizacje",
      "color": "#fd79a8"
    },
    "project": {
      "label": "Projekty i produkty",
      "color": "#00b894"
    }
  },
  "nodes": [
    {
      "id": "roman_rozenberger",
      "label": "Roman Rozenberger",
      "category": "person",
      "description": "Przedsiębiorca i specjalista marketingu internetowego z ponad 10-letnim doświadczeniem w SEO, Google Ads, AI i automatyzacji. Właściciel IBB MEDIA, prelegent, szkoleniowiec i konsultant dla MŚP.",
      "salience": 1
    },
    {
      "id": "ibb_media",
      "label": "IBB MEDIA",
      "category": "organization",
      "description": "Główna działalność gospodarcza Romana Rozenbergera z siedzibą w Klenicy. Oferuje usługi SEO, Google Ads, automatyzacji AI, tworzenia stron i konsultacji marketingowych.",
      "salience": 0.9
    },
    {
      "id": "seo",
      "label": "SEO",
      "category": "service",
      "description": "Pozycjonowanie stron i sklepów internetowych w wyszukiwarkach. Jedna z kluczowych specjalizacji Romana, realizowana od 2010 roku.",
      "salience": 0.85
    },
    {
      "id": "google_ads",
      "label": "Google Ads",
      "category": "service",
      "description": "Kampanie reklamowe PPC w systemie Google. Roman jest certyfikowanym specjalistą Google Ads z naciskiem na rentowność i optymalizację kosztów.",
      "salience": 0.85
    },
    {
      "id": "automatyzacja_ai",
      "label": "Automatyzacja i AI",
      "category": "service",
      "description": "Wdrażanie automatyzacji procesów biznesowych i wykorzystanie modeli językowych (LLM) dla MŚP. Aktualny główny kierunek rozwoju kompetencji Romana.",
      "salience": 0.85
    },
    {
      "id": "fox_strategy",
      "label": "Fox Strategy",
      "category": "organization",
      "description": "Agencja SEO/SEM z Wrocławia, z którą Roman współpracuje w zakresie doradztwa projektowego i automatyzacji. Wcześniej realizował tam projekty agencyjne.",
      "salience": 0.6
    },
    {
      "id": "adwave",
      "label": "AdWave",
      "category": "organization",
      "description": "Agencja marketingowa z Zielonej Góry. Współpraca z Romanem obejmuje konsultacje, wspólne mastermindy i transfer wiedzy.",
      "salience": 0.45
    },
    {
      "id": "google_analytics",
      "label": "Google Analytics",
      "category": "tool",
      "description": "System analityki internetowej, w którym Roman posiada certyfikację. Oferuje konfigurację, audyty i integracje z e-commerce.",
      "salience": 0.7
    },
    {
      "id": "google_tag_manager",
      "label": "Google Tag Manager",
      "category": "tool",
      "description": "Narzędzie do zarządzania tagami i śledzeniem na stronach. Roman wdraża GTM dla klientów, w tym na platformach jak Joomla czy WooCommerce.",
      "salience": 0.55
    },
    {
      "id": "n8n",
      "label": "n8n",
      "category": "tool",
      "description": "Platforma do automatyzacji workflow open-source. Roman wykorzystuje ją do tworzenia automatyzacji dla klientów i udostępnia własne szablony.",
      "salience": 0.65
    },
    {
      "id": "make_com",
      "label": "Make.com",
      "category": "tool",
      "description": "Platforma no-code do automatyzacji procesów. Jedna z technologii używanych przez Romana do wdrażania automatyzacji w firmach.",
      "salience": 0.5
    },
    {
      "id": "dify",
      "label": "Dify",
      "category": "tool",
      "description": "Platforma LLM Ops do tworzenia chatbotów i workflow bazujących na AI. Narzędzie wykorzystywane przez Romana w projektach AI.",
      "salience": 0.5
    },
    {
      "id": "flowise",
      "label": "Flowise",
      "category": "tool",
      "description": "Narzędzie open-source do tworzenia workflow opartych na LLM. Roman wykorzystuje je w wersji self-hosted.",
      "salience": 0.45
    },
    {
      "id": "semkrk",
      "label": "semKRK",
      "category": "event",
      "description": "Cykliczna konferencja branży SEM w Krakowie. Roman był prelegentem na semKRK #11 (zdobył nagrodę #1) i jest sędzią konkursów.",
      "salience": 0.6
    },
    {
      "id": "wordcamp_warsaw",
      "label": "WordCamp Warsaw 2022",
      "category": "event",
      "description": "Konferencja społeczności WordPress w Warszawie. Roman występował jako prelegent, dzieląc się wiedzą o SEO i SEM.",
      "salience": 0.5
    },
    {
      "id": "klenica",
      "label": "Klenica",
      "category": "location",
      "description": "Miejscowość w województwie lubuskim, gdzie zarejestrowana jest firma IBB MEDIA. Siedziba działalności Romana Rozenbergera.",
      "salience": 0.4
    },
    {
      "id": "zielona_gora",
      "label": "Zielona Góra",
      "category": "location",
      "description": "Główny obszar działania Romana w województwie lubuskim. Miejsce współpracy z AdWave i organizacjami lokalnymi.",
      "salience": 0.45
    },
    {
      "id": "konsultacje",
      "label": "Konsultacje",
      "category": "service",
      "description": "Doradztwo dla firm w zakresie SEO, Google Ads, analityki i automatyzacji. Roman diagnozuje problemy i proponuje rozwiązania optymalizacyjne.",
      "salience": 0.7
    },
    {
      "id": "szkolenia",
      "label": "Szkolenia",
      "category": "service",
      "description": "Prowadzenie szkoleń wewnętrznych dla firm z zakresu analityki, SEO, Google Ads i Facebook Ads. Roman jest cenionym szkoleniowcem.",
      "salience": 0.6
    },
    {
      "id": "google_ad_grants",
      "label": "Google Ad Grants",
      "category": "service",
      "description": "Program Google oferujący NGO 10 000 USD miesięcznie na reklamy. Roman pomaga organizacjom pozarządowym uzyskać i wykorzystać te środki.",
      "salience": 0.5
    },
    {
      "id": "wordpress",
      "label": "WordPress",
      "category": "tool",
      "description": "System CMS, na którym Roman tworzy strony internetowe. Aktywny członek społeczności WordPress w Polsce.",
      "salience": 0.55
    },
    {
      "id": "analityka_internetowa",
      "label": "Analityka internetowa",
      "category": "concept",
      "description": "Dziedzina obejmująca mierzenie i analizę danych z witryn. Kluczowa kompetencja Romana, na której opiera decyzje optymalizacyjne.",
      "salience": 0.7
    },
    {
      "id": "llm",
      "label": "LLM (Large Language Models)",
      "category": "concept",
      "description": "Duże modele językowe (GPT, Claude) wykorzystywane przez Romana w projektach automatyzacji i tworzenia narzędzi AI.",
      "salience": 0.6
    },
    {
      "id": "github_projekty",
      "label": "Projekty GitHub",
      "category": "project",
      "description": "Repozytoria open-source Romana na GitHubie, w tym ai-overview-extractor, siteFocusOllama, google-ads-generator-with-ai-assistants.",
      "salience": 0.55
    },
    {
      "id": "ai_overview_extractor",
      "label": "AI Overview Extractor",
      "category": "project",
      "description": "Narzędzie JavaScript do ekstrakcji AI Overview z wyników wyszukiwania Google. Projekt open-source Romana na GitHubie.",
      "salience": 0.45
    },
    {
      "id": "site_focus_ollama",
      "label": "siteFocusOllama",
      "category": "project",
      "description": "Projekt Python wykorzystujący lokalne modele LLM (Ollama) do analizy stron. Narzędzie open-source autorstwa Romana.",
      "salience": 0.45
    },
    {
      "id": "google_ads_generator_ai",
      "label": "Google Ads Generator with AI",
      "category": "project",
      "description": "Narzędzie wykorzystujące agentów AI do generowania zgodnych z polityką reklam Google Ads. Crawluje strony i waliduje limity.",
      "salience": 0.5
    },
    {
      "id": "ai_devs",
      "label": "AI Devs",
      "category": "event",
      "description": "Program edukacyjny o AI, w którym uczestniczy Roman. Prowadzony przez Adama Gospodarczyka i społeczność deweloperów AI.",
      "salience": 0.45
    },
    {
      "id": "rentownosc",
      "label": "Rentowność",
      "category": "concept",
      "description": "Kluczowa wartość w podejściu Romana do marketingu. Wszystkie działania ocenia przez pryzmat zwrotu z inwestycji i zysku klienta.",
      "salience": 0.6
    },
    {
      "id": "msp",
      "label": "MŚP (Mikro, Małe, Średnie Przedsiębiorstwa)",
      "category": "concept",
      "description": "Główna grupa docelowa usług Romana. Specjalizuje się w rozwiązaniach dopasowanych do budżetów i potrzeb mniejszych firm.",
      "salience": 0.55
    },
    {
      "id": "ngo",
      "label": "Organizacje pozarządowe (NGO)",
      "category": "concept",
      "description": "Sektor, któremu Roman pomaga w ramach Google for Nonprofits. Tworzy strony i prowadzi kampanie Ad Grants dla NGO.",
      "salience": 0.45
    },
    {
      "id": "qdrant",
      "label": "Qdrant",
      "category": "tool",
      "description": "Wektorowa baza danych open-source do systemów RAG. Narzędzie wykorzystywane przez Romana w projektach AI.",
      "salience": 0.4
    },
    {
      "id": "supabase",
      "label": "Supabase",
      "category": "tool",
      "description": "Platforma backend-as-a-service z obsługą wektorowych baz danych. Roman wykorzystuje ją w projektach AI i automatyzacji.",
      "salience": 0.4
    },
    {
      "id": "scrapy",
      "label": "Scrapy",
      "category": "tool",
      "description": "Framework Python do web scrapingu. Narzędzie wykorzystywane przez Romana do automatyzacji pozyskiwania danych.",
      "salience": 0.4
    },
    {
      "id": "ai_seo",
      "label": "AI SEO",
      "category": "concept",
      "description": "Optymalizacja treści pod kątem AI i LLM. Roman opracował framework AI SEO Checklist z 5 warstwami optymalizacji.",
      "salience": 0.55
    },
    {
      "id": "facebook_ads",
      "label": "Facebook Ads",
      "category": "service",
      "description": "Kampanie reklamowe w systemie Meta. Roman prowadzi kampanie i szkoli firmy z wykorzystania Facebook Ads.",
      "salience": 0.5
    }
  ],
  "links": [
    {
      "source": "roman_rozenberger",
      "target": "ibb_media",
      "label": "jest właścicielem"
    },
    {
      "source": "roman_rozenberger",
      "target": "seo",
      "label": "specjalizuje się w"
    },
    {
      "source": "roman_rozenberger",
      "target": "google_ads",
      "label": "specjalizuje się w"
    },
    {
      "source": "roman_rozenberger",
      "target": "automatyzacja_ai",
      "label": "specjalizuje się w"
    },
    {
      "source": "roman_rozenberger",
      "target": "fox_strategy",
      "label": "współpracuje z"
    },
    {
      "source": "roman_rozenberger",
      "target": "adwave",
      "label": "współpracuje z"
    },
    {
      "source": "roman_rozenberger",
      "target": "google_analytics",
      "label": "posiada certyfikację"
    },
    {
      "source": "roman_rozenberger",
      "target": "google_ads",
      "label": "posiada certyfikację"
    },
    {
      "source": "roman_rozenberger",
      "target": "semkrk",
      "label": "był prelegentem na"
    },
    {
      "source": "roman_rozenberger",
      "target": "semkrk",
      "label": "jest sędzią na"
    },
    {
      "source": "roman_rozenberger",
      "target": "wordcamp_warsaw",
      "label": "był prelegentem na"
    },
    {
      "source": "roman_rozenberger",
      "target": "klenica",
      "label": "mieszka w"
    },
    {
      "source": "roman_rozenberger",
      "target": "zielona_gora",
      "label": "działa w regionie"
    },
    {
      "source": "roman_rozenberger",
      "target": "konsultacje",
      "label": "świadczy"
    },
    {
      "source": "roman_rozenberger",
      "target": "szkolenia",
      "label": "prowadzi"
    },
    {
      "source": "roman_rozenberger",
      "target": "github_projekty",
      "label": "tworzy"
    },
    {
      "source": "roman_rozenberger",
      "target": "ai_devs",
      "label": "uczestniczy w"
    },
    {
      "source": "roman_rozenberger",
      "target": "msp",
      "label": "obsługuje"
    },
    {
      "source": "roman_rozenberger",
      "target": "ngo",
      "label": "wspiera"
    },
    {
      "source": "roman_rozenberger",
      "target": "rentownosc",
      "label": "koncentruje się na"
    },
    {
      "source": "ibb_media",
      "target": "seo",
      "label": "oferuje"
    },
    {
      "source": "ibb_media",
      "target": "google_ads",
      "label": "oferuje"
    },
    {
      "source": "ibb_media",
      "target": "automatyzacja_ai",
      "label": "oferuje"
    },
    {
      "source": "ibb_media",
      "target": "konsultacje",
      "label": "oferuje"
    },
    {
      "source": "ibb_media",
      "target": "szkolenia",
      "label": "oferuje"
    },
    {
      "source": "ibb_media",
      "target": "klenica",
      "label": "ma siedzibę w"
    },
    {
      "source": "seo",
      "target": "analityka_internetowa",
      "label": "wymaga"
    },
    {
      "source": "seo",
      "target": "wordpress",
      "label": "wykorzystuje"
    },
    {
      "source": "seo",
      "target": "ai_seo",
      "label": "ewoluuje w kierunku"
    },
    {
      "source": "google_ads",
      "target": "google_analytics",
      "label": "integruje się z"
    },
    {
      "source": "google_ads",
      "target": "google_tag_manager",
      "label": "wykorzystuje"
    },
    {
      "source": "google_ads",
      "target": "rentownosc",
      "label": "optymalizuje pod kątem"
    },
    {
      "source": "automatyzacja_ai",
      "target": "n8n",
      "label": "wykorzystuje"
    },
    {
      "source": "automatyzacja_ai",
      "target": "make_com",
      "label": "wykorzystuje"
    },
    {
      "source": "automatyzacja_ai",
      "target": "dify",
      "label": "wykorzystuje"
    },
    {
      "source": "automatyzacja_ai",
      "target": "flowise",
      "label": "wykorzystuje"
    },
    {
      "source": "automatyzacja_ai",
      "target": "llm",
      "label": "bazuje na"
    },
    {
      "source": "llm",
      "target": "qdrant",
      "label": "wykorzystuje"
    },
    {
      "source": "llm",
      "target": "supabase",
      "label": "wykorzystuje"
    },
    {
      "source": "github_projekty",
      "target": "ai_overview_extractor",
      "label": "zawiera"
    },
    {
      "source": "github_projekty",
      "target": "site_focus_ollama",
      "label": "zawiera"
    },
    {
      "source": "github_projekty",
      "target": "google_ads_generator_ai",
      "label": "zawiera"
    },
    {
      "source": "ai_overview_extractor",
      "target": "ai_seo",
      "label": "wspiera"
    },
    {
      "source": "site_focus_ollama",
      "target": "llm",
      "label": "wykorzystuje"
    },
    {
      "source": "google_ads_generator_ai",
      "target": "google_ads",
      "label": "automatyzuje"
    },
    {
      "source": "google_ads_generator_ai",
      "target": "llm",
      "label": "wykorzystuje"
    },
    {
      "source": "fox_strategy",
      "target": "seo",
      "label": "świadczy usługi"
    },
    {
      "source": "fox_strategy",
      "target": "automatyzacja_ai",
      "label": "współpracuje w zakresie"
    },
    {
      "source": "adwave",
      "target": "zielona_gora",
      "label": "działa w"
    },
    {
      "source": "google_ad_grants",
      "target": "ngo",
      "label": "dedykowane dla"
    },
    {
      "source": "google_ad_grants",
      "target": "google_ads",
      "label": "jest częścią"
    },
    {
      "source": "konsultacje",
      "target": "analityka_internetowa",
      "label": "obejmuje"
    },
    {
      "source": "konsultacje",
      "target": "rentownosc",
      "label": "koncentruje się na"
    },
    {
      "source": "szkolenia",
      "target": "seo",
      "label": "obejmują"
    },
    {
      "source": "szkolenia",
      "target": "google_ads",
      "label": "obejmują"
    },
    {
      "source": "szkolenia",
      "target": "facebook_ads",
      "label": "obejmują"
    },
    {
      "source": "n8n",
      "target": "msp",
      "label": "dostosowane do"
    },
    {
      "source": "analityka_internetowa",
      "target": "google_analytics",
      "label": "wykorzystuje"
    },
    {
      "source": "analityka_internetowa",
      "target": "google_tag_manager",
      "label": "wykorzystuje"
    },
    {
      "source": "ai_seo",
      "target": "llm",
      "label": "optymalizuje pod"
    },
    {
      "source": "scrapy",
      "target": "seo",
      "label": "wspiera"
    },
    {
      "source": "semkrk",
      "target": "seo",
      "label": "dotyczy tematyki"
    },
    {
      "source": "semkrk",
      "target": "google_ads",
      "label": "dotyczy tematyki"
    },
    {
      "source": "wordcamp_warsaw",
      "target": "wordpress",
      "label": "dotyczy"
    }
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
