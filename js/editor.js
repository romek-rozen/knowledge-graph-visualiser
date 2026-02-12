const Editor = (() => {
    let currentData = null;
    let renderTimeout = null;

    const editorEl = () => document.getElementById("editor");
    const statusEl = () => document.getElementById("status");

    function updateHash(data) {
        try {
            const json = JSON.stringify(data);
            const compressed = pako.deflate(new TextEncoder().encode(json));
            const base64 = btoa(String.fromCharCode(...compressed));
            history.replaceState(null, "", "#" + base64);
        } catch (e) { /* ignore */ }
    }

    function loadFromHash() {
        const hash = window.location.hash.slice(1);
        if (!hash) return null;
        try {
            const binary = atob(hash);
            const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
            const json = pako.inflate(bytes, { to: "string" });
            return JSON.parse(json);
        } catch (e) {
            return null;
        }
    }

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
            updateHash(data);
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

    return { init, loadData, loadFromHash, getCurrentData, setStatus, tryParseAndRender };
})();
