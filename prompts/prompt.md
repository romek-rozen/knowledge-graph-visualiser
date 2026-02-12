# Prompt do generowania grafu wiedzy

Skopiuj poniższy prompt i wklej go do dowolnego LLM (ChatGPT, Claude, Gemini itp.). Pod spodem wklej swoją treść — artykuł, stronę, notatki, cokolwiek.

---

Na podstawie poniższej treści stwórz graf wiedzy. Postępuj według tych kroków:

**Krok 1 — Ekstrakcja encji**
Przeczytaj treść i zidentyfikuj wszystkie encje: osoby, organizacje, miejsca, produkty, koncepty, procesy, metryki, wydarzenia. Dla każdej encji określ jej typ.

**Krok 2 — Centralna encja**
Określ, która encja jest głównym tematem treści. To ta, bez której reszta nie ma sensu. Wszystkie inne encje powinny się do niej odnosić.

**Krok 3 — Hierarchia ważności**
Sklasyfikuj encje:
- **Primary** (salience 0.8–1.0) — centralna encja i kluczowe koncepty
- **Secondary** (salience 0.5–0.7) — istotne encje wspierające temat
- **Supporting** (salience 0.2–0.4) — kontekst, tło, encje poboczne

**Krok 4 — Relacje**
Dla każdej pary powiązanych encji określ relację (np. "jest częścią", "należy do", "używa", "jest typem", "wpływa na").

**Krok 5 — Wygeneruj JSON**

Zwróć wynik TYLKO jako czysty JSON (bez markdown, bez komentarzy) w tym formacie:

```json
{
  "title": "Tytuł grafu",
  "categories": {
    "category_key": { "label": "Nazwa kategorii", "color": "#hex" }
  },
  "nodes": [
    {
      "id": "unikalny_id",
      "label": "Nazwa wyświetlana",
      "category": "category_key",
      "description": "Krótki opis encji (1-2 zdania)",
      "salience": 0.85
    }
  ],
  "links": [
    { "source": "id_źródłowego", "target": "id_docelowego", "label": "nazwa relacji" }
  ]
}
```

Pole `salience` (0–1) oznacza jak ważna jest encja w kontekście treści. Centralna encja ma salience 1.0.

Treść do analizy:

[WKLEJ TUTAJ SWOJĄ TREŚĆ]
