const InfoPanel = (() => {
    const panel = () => document.getElementById("infoPanel");

    function linkId(l, prop) {
        return typeof l[prop] === "object" ? l[prop].id : l[prop];
    }

    function linkButtons(source, target, label) {
        const esc = (s) => (s || '').replace(/"/g, '&quot;');
        return `<div class="link-actions">` +
            `<button data-edit-link data-source="${esc(source)}" data-target="${esc(target)}" data-label="${esc(label)}">Edytuj</button>` +
            `<button class="btn-del" data-delete-link data-source="${esc(source)}" data-target="${esc(target)}" data-label="${esc(label)}">Usuń</button>` +
            `</div>`;
    }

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

        // Action buttons for the node
        metaEl.innerHTML += `<div class="info-actions">` +
            `<button class="btn-edit" id="infoEditNode" data-node-id="${d.id}">Edytuj</button>` +
            `<button class="btn-delete" id="infoDeleteNode" data-node-id="${d.id}">Usuń</button>` +
            `</div>`;

        const nodeMap = Object.fromEntries(data.nodes.map(n => [n.id, n.label]));

        const outgoing = data.links.filter(l => linkId(l, 'source') === d.id);
        const incoming = data.links.filter(l => linkId(l, 'target') === d.id);

        const connEl = document.getElementById("infoConnections");
        connEl.innerHTML = "";

        if (outgoing.length) {
            let html = "<h4>Relacje wychodzące</h4><ul>";
            for (const l of outgoing) {
                const s = linkId(l, 'source');
                const t = linkId(l, 'target');
                html += `<li class="link-item"><span class="link-text">— <em>${l.label}</em> → <strong>${nodeMap[t] || t}</strong></span>${linkButtons(s, t, l.label)}</li>`;
            }
            html += "</ul>";
            connEl.innerHTML += html;
        }

        if (incoming.length) {
            let html = "<h4>Relacje przychodzące</h4><ul>";
            for (const l of incoming) {
                const s = linkId(l, 'source');
                const t = linkId(l, 'target');
                html += `<li class="link-item"><span class="link-text"><strong>${nodeMap[s] || s}</strong> — <em>${l.label}</em> →</span>${linkButtons(s, t, l.label)}</li>`;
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
