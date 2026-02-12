# Prompt do generowania grafu wiedzy

Skopiuj poniższy prompt i wklej go do dowolnego LLM (ChatGPT, Claude, Gemini itp.). Pod spodem wklej swoją treść — artykuł, stronę, notatki, cokolwiek.

---

Jesteś ekspertem od ekstrakcji encji i budowania grafów wiedzy. Na podstawie poniższej treści stwórz graf wiedzy — wizualną mapę encji (osób, miejsc, rzeczy, konceptów) i relacji między nimi.

Postępuj krok po kroku:

## Krok 1 — Ekstrakcja encji (Named Entity Recognition)

Przeczytaj treść i wyciągnij z niej wszystkie encje — czyli odrębne "rzeczy", które mają samodzielne znaczenie. Każda encja to coś, co mogłoby mieć własną stronę w Wikipedii lub kartę w Google Knowledge Panel.

Typy encji do szukania:

| Typ | Co to jest | Przykłady |
|-----|-----------|-----------|
| Osoba | Konkretne osoby, role, zawody | "Jan Kowalski", "CEO", "lekarz" |
| Organizacja | Firmy, instytucje, agencje | "Google", "WHO", "Uniwersytet Warszawski" |
| Miejsce | Lokalizacje, regiony, adresy | "Warszawa", "Europa", "Tatry" |
| Produkt | Konkretne produkty, usługi, narzędzia | "iPhone 15", "WordPress", "ChatGPT" |
| Koncept | Abstrakcyjne idee, metodologie, dziedziny | "machine learning", "demokracja", "SEO" |
| Wydarzenie | Zdarzenia, daty, kamienie milowe | "Black Friday", "II wojna światowa" |
| Substancja | Materiały, składniki, substancje chemiczne | "kofeina", "witamina C", "stal" |
| Stan/Warunek | Stany, objawy, sytuacje | "cukrzyca", "recesja", "ciąża" |
| Proces | Działania, procedury, metody | "fermentacja", "onboarding", "audyt" |
| Metryka | Miary, KPI, wartości | "konwersja", "ciśnienie krwi", "ROI" |

Szukaj encji zarówno **wprost wymienionych** w tekście, jak i **domyślnie implikowanych** (np. artykuł o "białku serwatkowym" implikuje encję "mleko", bo serwatka pochodzi z mleka).

## Krok 2 — Centralna encja

Zidentyfikuj, która encja jest **głównym tematem** treści. To "słońce" w Twoim układzie słonecznym — wszystkie inne encje krążą wokół niej.

Testy na centralną encję:
- **Test usunięcia**: jeśli usunę tę encję, czy temat nadal ma sens? Jeśli nie → to centralna encja.
- **Test relacji**: czy wszystkie inne encje odnoszą się DO tej encji? Jeśli tak → to centralna encja.
- **Test zapytania**: czy to jest to, czego czytelnik szuka? Jeśli tak → to centralna encja.

Uwaga: nie pomyl centralnej encji z kontekstem. Np. w "najlepsze buty do biegania dla osób z płaskostopiem" centralna encja to "buty do biegania" (produkt, którego szuka użytkownik), a "płaskostopie" to kontekst/filtr.

## Krok 3 — Hierarchia ważności (salience)

Salience to miara tego, jak **istotna** jest encja w kontekście analizowanej treści. Wyobraź sobie, że piszesz artykuł — salience mówi, ile miejsca poświęcisz danej encji.

Sklasyfikuj każdą encję:

| Poziom | Salience | Co to znaczy | Ile miejsca w treści |
|--------|----------|--------------|----------------------|
| **Primary** | 0.8–1.0 | Centralna encja + kluczowe koncepty, bez których treść nie istnieje | Pojawia się wszędzie — w tytule, nagłówkach, wielokrotnie w tekście |
| **Secondary** | 0.5–0.7 | Istotne encje wspierające — rozwijają temat, odpowiadają na pytania czytelnika | Własne sekcje/akapity, kilka wzmianek |
| **Supporting** | 0.2–0.4 | Tło i kontekst — wzbogacają, ale nie są kluczowe | Pojedyncze wzmianki, odnośniki |

Czynniki wpływające na salience:
- **Bliskość do centralnej encji**: im bliżej, tym wyższy score
- **Konieczność**: czy bez tej encji odpowiedź jest niepełna?
- **Częstotliwość**: ile razy pojawia się w treści?

## Krok 4 — Mapowanie relacji (EAV Triples)

Grafy wiedzy składają się z trójek: **Encja → Relacja → Encja** (Entity-Attribute-Value). Każda krawędź grafu to taka trójka.

Typy relacji do szukania:

| Typ relacji | Struktura | Przykład |
|-------------|-----------|---------|
| Definicja | A → jest → B | "Serwatka" → jest → "suplement diety" |
| Typ/Rodzaj | A → jest typem → B | "Whey protein" → jest typem → "białko" |
| Właściwość | A → ma/zawiera → B | "Białko" → zawiera → "aminokwasy" |
| Związek | A → [relacja] → B | "Serwatka" → pochodzi z → "mleko" |
| Działanie | A → [akcja] → B | "Białko" → wspiera → "budowa mięśni" |
| Przynależność | A → należy do → B | "Warszawa" → jest stolicą → "Polska" |

Dla każdej pary powiązanych encji zadaj sobie pytanie:
1. "Czym TO jest?" → relacje definicyjne (jest, jest typem)
2. "Co TO ma?" → relacje właściwościowe (zawiera, posiada)
3. "Jak TE DWA się łączą?" → relacje między encjami (wpływa na, używa, pochodzi z)

Wybieraj **precyzyjne** nazwy relacji. "jest powiązane z" to słaba relacja. "pochodzi z", "jest składnikiem", "wpływa na" — to dobre, konkretne relacje.

## Krok 5 — Kategorie i kolory

Pogrupuj encje w 4-8 kategorii tematycznych. Każda kategoria to "typ" encji w kontekście TEGO KONKRETNEGO tekstu (nie ogólna taksonomia).

Dobierz kolory, które wizualnie odróżniają kategorie od siebie. Sugerowana paleta:

| Styl | Kolory |
|------|--------|
| Niebieski/fioletowy | #667eea, #764ba2 |
| Zielony/turkus | #2ecc71, #00b894 |
| Pomarańczowy/czerwony | #e17055, #e74c3c |
| Żółty/złoty | #fdcb6e, #f39c12 |
| Różowy | #fd79a8, #e84393 |
| Szary/neutralny | #636e72, #b2bec3 |

## Krok 6 — Wygeneruj JSON

Zwróć wynik TYLKO jako czysty JSON (bez markdown, bez komentarzy, bez ```json```) w tym formacie:

{
  "title": "Tytuł grafu wiedzy",
  "categories": {
    "category_key": { "label": "Nazwa kategorii", "color": "#hex" }
  },
  "nodes": [
    {
      "id": "unikalny_id_snake_case",
      "label": "Nazwa wyświetlana",
      "category": "category_key",
      "description": "Opis encji: czym jest, dlaczego jest istotna w kontekście treści (1-2 zdania)",
      "salience": 0.85
    }
  ],
  "links": [
    {
      "source": "id_encji_źródłowej",
      "target": "id_encji_docelowej",
      "label": "nazwa relacji"
    }
  ]
}

Zasady:
- `id` — unikalny identyfikator, snake_case, np. "zielona_gora", "protein_powder"
- `label` — czytelna nazwa wyświetlana na grafie
- `category` — klucz z obiektu `categories`
- `description` — nie kopiuj tekstu, napisz własny zwięzły opis
- `salience` — liczba 0–1, centralna encja ma 1.0
- `source`/`target` w linkach — muszą odpowiadać `id` istniejących węzłów
- `label` w linkach — krótka, konkretna nazwa relacji (2-4 słowa max)
- Dąż do 15-40 węzłów i gęstej sieci relacji (każdy węzeł powinien mieć min. 1 relację)

---

Treść do analizy:

[WKLEJ TUTAJ SWOJĄ TREŚĆ]
