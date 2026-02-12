const Editor = (() => {
    let currentData = null;
    let renderTimeout = null;

    const editorEl = () => document.getElementById("editor");
    const statusEl = () => document.getElementById("status");

    function setStatus(msg, type) {
        const el = statusEl();
        el.textContent = msg;
        el.className = "status " + (type || "");
    }

    function tryParseAndRender() {
        const text = editorEl().value.trim();
        if (!text) {
            setStatus("Pusty edytor", "error");
            return;
        }
        try {
            const data = JSON.parse(text);
            if (!data.nodes || !data.links) {
                setStatus("Brak nodes lub links", "error");
                return;
            }
            currentData = data;
            InfoPanel.close();
            GraphRenderer.render(data);
            setStatus(`OK — ${data.nodes.length} węzłów, ${data.links.length} relacji`, "ok");
        } catch (e) {
            setStatus("Błąd JSON: " + e.message, "error");
        }
    }

    function scheduleRender() {
        clearTimeout(renderTimeout);
        renderTimeout = setTimeout(tryParseAndRender, 500);
    }

    function loadData(data) {
        editorEl().value = JSON.stringify(data, null, 2);
        tryParseAndRender();
    }

    function getCurrentData() {
        return currentData;
    }

    function init() {
        const el = editorEl();
        el.addEventListener("input", scheduleRender);
        el.addEventListener("keydown", (e) => {
            if (e.key === "Tab") {
                e.preventDefault();
                const start = el.selectionStart;
                const end = el.selectionEnd;
                el.value = el.value.substring(0, start) + "  " + el.value.substring(end);
                el.selectionStart = el.selectionEnd = start + 2;
                scheduleRender();
            }
        });
    }

    return { init, loadData, getCurrentData, setStatus, tryParseAndRender };
})();
