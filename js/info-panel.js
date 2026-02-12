const InfoPanel = (() => {
    const panel = () => document.getElementById("infoPanel");

    function show(d, data) {
        const categories = data.categories || {};
        const cat = categories[d.category];

        document.getElementById("infoLabel").textContent = d.label;
        document.getElementById("infoDescription").textContent = d.description || "";

        const metaEl = document.getElementById("infoMeta");
        metaEl.innerHTML = "";
        if (cat) {
            metaEl.innerHTML = `<span class="cat-dot" style="background:${cat.color}"></span>${cat.label}`;
        }
        if (d.salience != null) {
            metaEl.innerHTML += `<span style="margin-left:8px;background:#667eea;color:#fff;padding:1px 7px;border-radius:10px;font-size:0.82em">Istotność: ${d.salience}</span>`;
        }
        metaEl.innerHTML += `<span style="margin-left:auto;color:#bbb">id: ${d.id}</span>`;

        const nodeMap = Object.fromEntries(data.nodes.map(n => [n.id, n.label]));

        const outgoing = data.links.filter(l => {
            const sid = typeof l.source === "object" ? l.source.id : l.source;
            return sid === d.id;
        });
        const incoming = data.links.filter(l => {
            const tid = typeof l.target === "object" ? l.target.id : l.target;
            return tid === d.id;
        });

        const connEl = document.getElementById("infoConnections");
        connEl.innerHTML = "";

        if (outgoing.length) {
            let html = "<h4>Relacje wychodzące</h4><ul>";
            for (const l of outgoing) {
                const tid = typeof l.target === "object" ? l.target.id : l.target;
                html += `<li>— <em>${l.label}</em> → <strong>${nodeMap[tid] || tid}</strong></li>`;
            }
            html += "</ul>";
            connEl.innerHTML += html;
        }

        if (incoming.length) {
            let html = "<h4>Relacje przychodzące</h4><ul>";
            for (const l of incoming) {
                const sid = typeof l.source === "object" ? l.source.id : l.source;
                html += `<li><strong>${nodeMap[sid] || sid}</strong> — <em>${l.label}</em> → <strong>${d.label}</strong></li>`;
            }
            html += "</ul>";
            connEl.innerHTML += html;
        }

        panel().classList.add("active");
    }

    function close() {
        panel().classList.remove("active");
    }

    function init() {
        document.getElementById("infoClose").addEventListener("click", close);
    }

    return { show, close, init };
})();
