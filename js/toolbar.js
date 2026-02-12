const Toolbar = (() => {
    function exportJSON() {
        const data = Editor.getCurrentData();
        if (!data) { Editor.setStatus("Brak danych do eksportu", "error"); return; }
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = (data.title || "graf").replace(/\s+/g, "_") + ".json";
        a.click();
        URL.revokeObjectURL(url);
    }

    function importJSON() {
        document.getElementById("fileInput").click();
    }

    function handleFileInput(e) {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            document.getElementById("editor").value = ev.target.result;
            Editor.tryParseAndRender();
        };
        reader.readAsText(file);
        e.target.value = "";
    }

    const PROMPT_TEXT = `Na podstawie poniższej treści stwórz graf wiedzy. Postępuj według tych kroków:

**Krok 1 — Ekstrakcja encji**
Przeczytaj treść i zidentyfikuj wszystkie encje: osoby, organizacje, miejsca, produkty, koncepty, procesy, metryki, wydarzenia. Dla każdej encji określ jej typ.

**Krok 2 — Centralna encja**
Określ, która encja jest głównym tematem treści. To ta, bez której reszta nie ma sensu. Wszystkie inne encje powinny się do niej odnosić.

**Krok 3 — Hierarchia ważności**
Sklasyfikuj encje:
- Primary (salience 0.8–1.0) — centralna encja i kluczowe koncepty
- Secondary (salience 0.5–0.7) — istotne encje wspierające temat
- Supporting (salience 0.2–0.4) — kontekst, tło, encje poboczne

**Krok 4 — Relacje**
Dla każdej pary powiązanych encji określ relację (np. "jest częścią", "należy do", "używa", "jest typem", "wpływa na").

**Krok 5 — Wygeneruj JSON**

Zwróć wynik TYLKO jako czysty JSON (bez markdown, bez komentarzy) w tym formacie:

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

Pole salience (0–1) oznacza jak ważna jest encja w kontekście treści. Centralna encja ma salience 1.0.

Treść do analizy:

[WKLEJ TUTAJ SWOJĄ TREŚĆ]`;

    function showPrompt() {
        const modal = document.getElementById("promptModal");
        document.getElementById("promptText").value = PROMPT_TEXT;
        modal.classList.add("active");
    }

    function init() {
        document.getElementById("btnNew").addEventListener("click", () => Editor.loadData(NEW_GRAPH));
        document.getElementById("btnExample").addEventListener("click", () => Editor.loadData(EXAMPLE_DATA));
        document.getElementById("btnImport").addEventListener("click", importJSON);
        document.getElementById("fileInput").addEventListener("change", handleFileInput);
        document.getElementById("btnExportJSON").addEventListener("click", exportJSON);
        document.getElementById("btnPrompt").addEventListener("click", showPrompt);
        document.getElementById("promptModalClose").addEventListener("click", () => {
            document.getElementById("promptModal").classList.remove("active");
        });
        document.getElementById("promptModal").addEventListener("click", (e) => {
            if (e.target === e.currentTarget) e.currentTarget.classList.remove("active");
        });
        document.getElementById("btnCopyPrompt").addEventListener("click", () => {
            navigator.clipboard.writeText(PROMPT_TEXT).then(() => {
                const btn = document.getElementById("btnCopyPrompt");
                btn.textContent = "Skopiowano!";
                setTimeout(() => btn.textContent = "Kopiuj prompt", 1500);
            });
        });
    }

    return { init };
})();
