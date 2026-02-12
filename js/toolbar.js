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

    let promptCache = null;

    function showPrompt() {
        const modal = document.getElementById("promptModal");
        const textarea = document.getElementById("promptText");

        if (promptCache) {
            textarea.value = promptCache;
            modal.classList.add("active");
            return;
        }

        textarea.value = "Ładowanie promptu...";
        modal.classList.add("active");

        fetch("prompts/prompt-generate-knowledge-graph.md")
            .then(r => r.text())
            .then(text => {
                // Wyciągnij treść po pierwszym "---" (pomijamy nagłówek MD)
                const parts = text.split(/^---$/m);
                promptCache = parts.length > 1 ? parts.slice(1).join("---").trim() : text.trim();
                textarea.value = promptCache;
            })
            .catch(() => {
                textarea.value = "Nie udało się załadować promptu.";
            });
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
        document.getElementById("btnShare").addEventListener("click", () => {
            navigator.clipboard.writeText(window.location.href).then(() => {
                const btn = document.getElementById("btnShare");
                btn.textContent = "Skopiowano link!";
                setTimeout(() => btn.textContent = "Udostępnij", 1500);
            });
        });
        document.getElementById("btnCopyPrompt").addEventListener("click", () => {
            const text = document.getElementById("promptText").value;
            navigator.clipboard.writeText(text).then(() => {
                const btn = document.getElementById("btnCopyPrompt");
                btn.textContent = "Skopiowano!";
                setTimeout(() => btn.textContent = "Kopiuj prompt", 1500);
            });
        });
    }

    return { init };
})();
