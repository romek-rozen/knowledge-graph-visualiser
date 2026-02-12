const EXAMPLE_DATA = 
{
  "title": "Fox Strategy - Agencja Marketingu Internetowego",
  "categories": {
    "organization": { "label": "Organizacja", "color": "#667eea" },
    "service": { "label": "Usługi marketingowe", "color": "#00b894" },
    "product": { "label": "Produkty edukacyjne", "color": "#fdcb6e" },
    "platform": { "label": "Platformy i narzędzia", "color": "#e17055" },
    "location": { "label": "Lokalizacja", "color": "#636e72" },
    "concept": { "label": "Koncepty i strategie", "color": "#764ba2" },
    "person": { "label": "Osoby", "color": "#fd79a8" }
  },
  "nodes": [
    {
      "id": "fox_strategy",
      "label": "Fox Strategy",
      "category": "organization",
      "description": "Wrocławska agencja marketingu internetowego specjalizująca się w SEO, SEM i content marketingu. Działa w modelu samoorganizacji i oferuje kompleksowe usługi dla firm B2B oraz sklepów internetowych.",
      "salience": 1.0
    },
    {
      "id": "seo",
      "label": "SEO / Pozycjonowanie",
      "category": "service",
      "description": "Kluczowa usługa agencji obejmująca optymalizację stron pod kątem wyszukiwarek. Fox Strategy oferuje pozycjonowanie lokalne, zagraniczne oraz dla sklepów internetowych.",
      "salience": 0.95
    },
    {
      "id": "sem",
      "label": "SEM",
      "category": "service",
      "description": "Search Engine Marketing - kompleksowe działania marketingowe w wyszukiwarkach łączące SEO z płatnymi kampaniami reklamowymi.",
      "salience": 0.85
    },
    {
      "id": "google_ads",
      "label": "Google Ads",
      "category": "service",
      "description": "Usługa prowadzenia kampanii PPC w systemie reklamowym Google. Obejmuje reklamy tekstowe, Google Shopping oraz kampanie dla aplikacji mobilnych.",
      "salience": 0.85
    },
    {
      "id": "marketing_internetowy",
      "label": "Marketing internetowy",
      "category": "concept",
      "description": "Szerokie pojęcie obejmujące wszystkie działania promocyjne w internecie - od SEO przez reklamy płatne po content marketing i social media.",
      "salience": 0.9
    },
    {
      "id": "wroclaw",
      "label": "Wrocław",
      "category": "location",
      "description": "Siedziba agencji Fox Strategy przy ul. Piłsudskiego 23. Miasto jest kluczowym kontekstem lokalnym dla firmy.",
      "salience": 0.7
    },
    {
      "id": "content_marketing",
      "label": "Content marketing",
      "category": "service",
      "description": "Usługa tworzenia wartościowych treści wspierających SEO i budujących wizerunek eksperta. Obejmuje copywriting, opisy produktów i artykuły blogowe.",
      "salience": 0.7
    },
    {
      "id": "aso",
      "label": "ASO (App Store Optimization)",
      "category": "service",
      "description": "Pozycjonowanie aplikacji mobilnych w Google Play i App Store. Fox Strategy jest jedną z nielicznych firm w Polsce specjalizujących się w tej usłudze.",
      "salience": 0.65
    },
    {
      "id": "sprytny_kurs_seo",
      "label": "Sprytny Kurs SEO",
      "category": "product",
      "description": "20-godzinny kurs online z zakresu SEO stworzony dla początkujących i średnio-zaawansowanych. Dostępny w Akademii Fox Strategy.",
      "salience": 0.6
    },
    {
      "id": "sprytny_kurs_ads",
      "label": "Sprytny Kurs Ads",
      "category": "product",
      "description": "40-godzinny kurs online dotyczący kampanii Google Ads. Przeznaczony dla osób chcących nauczyć się prowadzenia płatnych kampanii reklamowych.",
      "salience": 0.55
    },
    {
      "id": "akademia_fox_strategy",
      "label": "Akademia Fox Strategy",
      "category": "product",
      "description": "Platforma edukacyjna oferująca kursy online z zakresu SEO i Google Ads. Stanowi rozszerzenie działalności agencji o segment szkoleniowy.",
      "salience": 0.5
    },
    {
      "id": "podcast_dbf",
      "label": "Podcast Dziennik Budowy Firmy",
      "category": "product",
      "description": "Podcast biznesowo-marketingowy prowadzony przez zespół Fox Strategy od 2020 roku. Ukazuje się co 2 tygodnie.",
      "salience": 0.5
    },
    {
      "id": "sprytny_newsletter",
      "label": "Sprytny Newsletter",
      "category": "product",
      "description": "Biuletyn wysyłany co 2 tygodnie zawierający porady biznesowe, nowinki branżowe i materiały edukacyjne z zakresu marketingu.",
      "salience": 0.45
    },
    {
      "id": "audyt_seo",
      "label": "Audyt SEO",
      "category": "service",
      "description": "Kompleksowa analiza strony internetowej pod kątem optymalizacji dla wyszukiwarek. Wskazuje błędy i rekomendacje działań.",
      "salience": 0.6
    },
    {
      "id": "audyt_google_ads",
      "label": "Audyt Google Ads",
      "category": "service",
      "description": "Analiza konta reklamowego Google Ads identyfikująca nieefektywności i możliwości optymalizacji kampanii.",
      "salience": 0.5
    },
    {
      "id": "audyt_ux",
      "label": "Audyt UX",
      "category": "service",
      "description": "Analiza użyteczności strony internetowej pod kątem doświadczeń użytkownika i współczynnika konwersji.",
      "salience": 0.45
    },
    {
      "id": "pozycjonowanie_niemcy",
      "label": "Pozycjonowanie Niemcy",
      "category": "service",
      "description": "Specjalistyczna usługa SEO dla rynku niemieckiego obejmująca link building, copywriting po niemiecku i wsparcie prawno-księgowe.",
      "salience": 0.55
    },
    {
      "id": "pozycjonowanie_lokalne",
      "label": "Pozycjonowanie lokalne",
      "category": "service",
      "description": "Optymalizacja widoczności lokalnych biznesów w wynikach wyszukiwania Google dla zapytań z intencją lokalną.",
      "salience": 0.5
    },
    {
      "id": "pozycjonowanie_sklepow",
      "label": "Pozycjonowanie sklepów internetowych",
      "category": "service",
      "description": "Specjalistyczne SEO dla e-commerce uwzględniające specyfikę platform sklepowych i zachowań zakupowych użytkowników.",
      "salience": 0.6
    },
    {
      "id": "google",
      "label": "Google",
      "category": "platform",
      "description": "Główna wyszukiwarka internetowa stanowiąca fundament działań SEO i SEM. Dostawca narzędzi reklamowych i analitycznych.",
      "salience": 0.5
    },
    {
      "id": "google_analytics",
      "label": "Google Analytics",
      "category": "platform",
      "description": "Narzędzie analityczne Google do mierzenia ruchu i zachowań użytkowników na stronie. Fox Strategy oferuje audyty i konfigurację tego narzędzia.",
      "salience": 0.45
    },
    {
      "id": "google_play",
      "label": "Google Play",
      "category": "platform",
      "description": "Sklep z aplikacjami mobilnymi na system Android. Jedna z platform dla usług ASO oferowanych przez Fox Strategy.",
      "salience": 0.35
    },
    {
      "id": "app_store",
      "label": "App Store",
      "category": "platform",
      "description": "Sklep z aplikacjami Apple dla urządzeń iOS. Druga kluczowa platforma dla usług ASO.",
      "salience": 0.35
    },
    {
      "id": "amazon",
      "label": "Amazon",
      "category": "platform",
      "description": "Marketplace e-commerce dla którego Fox Strategy oferuje usługi Amazon SEO - optymalizacji widoczności produktów.",
      "salience": 0.35
    },
    {
      "id": "ppc",
      "label": "PPC (Pay Per Click)",
      "category": "concept",
      "description": "Model rozliczeń reklam internetowych gdzie płaci się za kliknięcia. Podstawa kampanii Google Ads.",
      "salience": 0.5
    },
    {
      "id": "konwersja",
      "label": "Konwersja",
      "category": "concept",
      "description": "Kluczowy wskaźnik efektywności działań marketingowych - realizacja pożądanego celu przez użytkownika (zakup, kontakt).",
      "salience": 0.55
    },
    {
      "id": "link_building",
      "label": "Link building",
      "category": "concept",
      "description": "Proces pozyskiwania linków zewnętrznych do strony jako element strategii SEO. Fox Strategy oferuje link building także na rynek niemiecki.",
      "salience": 0.45
    },
    {
      "id": "social_media",
      "label": "Social media",
      "category": "service",
      "description": "Usługi marketingu w mediach społecznościowych obejmujące prowadzenie profili i kampanie reklamowe Facebook Ads.",
      "salience": 0.45
    },
    {
      "id": "ewelina_podrez_siama",
      "label": "Ewelina Podrez-Siama",
      "category": "person",
      "description": "Kluczowa postać Fox Strategy wymieniana w kontekście wystąpień branżowych i rekomendacji klientów jako ekspert SEO/SEM.",
      "salience": 0.55
    },
    {
      "id": "katarzyna_baranowska",
      "label": "Katarzyna Baranowska",
      "category": "person",
      "description": "Osoba kontaktowa Fox Strategy odpowiedzialna za obsługę klientów. Prowadzi także warsztaty SEO.",
      "salience": 0.4
    },
    {
      "id": "konsultacje_seo",
      "label": "Konsultacje SEO",
      "category": "service",
      "description": "Indywidualne spotkania z ekspertem omawiające bieżące i strategiczne działania SEO dla konkretnej strony.",
      "salience": 0.45
    },
    {
      "id": "seo_dla_podcastow",
      "label": "SEO dla podcastów",
      "category": "service",
      "description": "Niszowa usługa optymalizacji widoczności podcastów w wyszukiwarkach i platformach podcastowych.",
      "salience": 0.4
    },
    {
      "id": "copywriting",
      "label": "Copywriting / Webwriting",
      "category": "service",
      "description": "Tworzenie treści na strony internetowe zoptymalizowanych pod SEO. Obejmuje opisy kategorii, usług i artykuły blogowe.",
      "salience": 0.55
    },
    {
      "id": "b2b",
      "label": "Sektor B2B",
      "category": "concept",
      "description": "Business-to-business - segment klientów Fox Strategy obejmujący firmy sprzedające usługi i produkty innym firmom.",
      "salience": 0.4
    },
    {
      "id": "ecommerce",
      "label": "E-commerce / Sklepy internetowe",
      "category": "concept",
      "description": "Sektor handlu elektronicznego będący kluczowym obszarem specjalizacji Fox Strategy w zakresie SEO i Google Ads.",
      "salience": 0.55
    },
    {
      "id": "analityka_internetowa",
      "label": "Analityka internetowa",
      "category": "service",
      "description": "Usługi związane z mierzeniem i analizą danych z witryn internetowych. Obejmuje konfigurację i audyt Google Analytics.",
      "salience": 0.45
    }
  ],
  "links": [
    { "source": "fox_strategy", "target": "seo", "label": "świadczy usługę" },
    { "source": "fox_strategy", "target": "sem", "label": "świadczy usługę" },
    { "source": "fox_strategy", "target": "google_ads", "label": "świadczy usługę" },
    { "source": "fox_strategy", "target": "content_marketing", "label": "świadczy usługę" },
    { "source": "fox_strategy", "target": "aso", "label": "specjalizuje się w" },
    { "source": "fox_strategy", "target": "wroclaw", "label": "ma siedzibę w" },
    { "source": "fox_strategy", "target": "marketing_internetowy", "label": "działa w branży" },
    { "source": "fox_strategy", "target": "akademia_fox_strategy", "label": "prowadzi" },
    { "source": "fox_strategy", "target": "podcast_dbf", "label": "produkuje" },
    { "source": "fox_strategy", "target": "sprytny_newsletter", "label": "wydaje" },
    { "source": "fox_strategy", "target": "ewelina_podrez_siama", "label": "reprezentowana przez" },
    { "source": "fox_strategy", "target": "katarzyna_baranowska", "label": "zatrudnia" },
    { "source": "fox_strategy", "target": "b2b", "label": "obsługuje sektor" },
    { "source": "fox_strategy", "target": "ecommerce", "label": "obsługuje sektor" },
    { "source": "seo", "target": "marketing_internetowy", "label": "jest częścią" },
    { "source": "seo", "target": "google", "label": "optymalizuje dla" },
    { "source": "seo", "target": "pozycjonowanie_lokalne", "label": "obejmuje" },
    { "source": "seo", "target": "pozycjonowanie_sklepow", "label": "obejmuje" },
    { "source": "seo", "target": "pozycjonowanie_niemcy", "label": "obejmuje" },
    { "source": "seo", "target": "link_building", "label": "wykorzystuje" },
    { "source": "seo", "target": "konwersja", "label": "wpływa na" },
    { "source": "sem", "target": "seo", "label": "obejmuje" },
    { "source": "sem", "target": "google_ads", "label": "obejmuje" },
    { "source": "google_ads", "target": "google", "label": "jest produktem" },
    { "source": "google_ads", "target": "ppc", "label": "działa w modelu" },
    { "source": "google_ads", "target": "konwersja", "label": "mierzy" },
    { "source": "aso", "target": "google_play", "label": "optymalizuje dla" },
    { "source": "aso", "target": "app_store", "label": "optymalizuje dla" },
    { "source": "content_marketing", "target": "copywriting", "label": "obejmuje" },
    { "source": "content_marketing", "target": "seo", "label": "wspiera" },
    { "source": "akademia_fox_strategy", "target": "sprytny_kurs_seo", "label": "oferuje" },
    { "source": "akademia_fox_strategy", "target": "sprytny_kurs_ads", "label": "oferuje" },
    { "source": "sprytny_kurs_seo", "target": "seo", "label": "uczy o" },
    { "source": "sprytny_kurs_ads", "target": "google_ads", "label": "uczy o" },
    { "source": "audyt_seo", "target": "seo", "label": "analizuje" },
    { "source": "audyt_google_ads", "target": "google_ads", "label": "analizuje" },
    { "source": "audyt_ux", "target": "konwersja", "label": "optymalizuje" },
    { "source": "pozycjonowanie_niemcy", "target": "link_building", "label": "obejmuje" },
    { "source": "pozycjonowanie_niemcy", "target": "copywriting", "label": "wymaga" },
    { "source": "pozycjonowanie_sklepow", "target": "ecommerce", "label": "dedykowane dla" },
    { "source": "google_analytics", "target": "analityka_internetowa", "label": "jest narzędziem" },
    { "source": "google_analytics", "target": "google", "label": "jest produktem" },
    { "source": "analityka_internetowa", "target": "konwersja", "label": "mierzy" },
    { "source": "fox_strategy", "target": "audyt_seo", "label": "świadczy usługę" },
    { "source": "fox_strategy", "target": "audyt_google_ads", "label": "świadczy usługę" },
    { "source": "fox_strategy", "target": "audyt_ux", "label": "świadczy usługę" },
    { "source": "fox_strategy", "target": "konsultacje_seo", "label": "świadczy usługę" },
    { "source": "fox_strategy", "target": "social_media", "label": "świadczy usługę" },
    { "source": "fox_strategy", "target": "analityka_internetowa", "label": "świadczy usługę" },
    { "source": "fox_strategy", "target": "seo_dla_podcastow", "label": "specjalizuje się w" },
    { "source": "konsultacje_seo", "target": "seo", "label": "dotyczy" },
    { "source": "amazon", "target": "ecommerce", "label": "jest platformą" },
    { "source": "fox_strategy", "target": "amazon", "label": "oferuje SEO dla" },
    { "source": "ewelina_podrez_siama", "target": "seo", "label": "jest ekspertem od" },
    { "source": "katarzyna_baranowska", "target": "seo", "label": "prowadzi warsztaty z" },
    { "source": "ppc", "target": "marketing_internetowy", "label": "jest modelem w" },
    { "source": "link_building", "target": "seo", "label": "jest elementem" },
    { "source": "copywriting", "target": "seo", "label": "wspiera" }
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
