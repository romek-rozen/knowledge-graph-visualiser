const Wikidata = (() => {
    const API = "https://www.wikidata.org/w/api.php";

    async function search(query, lang = "en") {
        const url = `${API}?action=wbsearchentities&search=${encodeURIComponent(query)}&language=${lang}&format=json&origin=*&limit=10`;
        const res = await fetch(url);
        const data = await res.json();
        return (data.search || []).map(e => ({
            id: e.id,
            label: e.label,
            description: e.description || ""
        }));
    }

    async function getEntity(qid, lang = "pl") {
        const url = `${API}?action=wbgetentities&ids=${qid}&languages=${lang}|en&props=labels|descriptions|claims&format=json&origin=*`;
        const res = await fetch(url);
        const data = await res.json();
        return data.entities?.[qid] || null;
    }

    function getLabel(entity, lang = "pl") {
        return entity?.labels?.[lang]?.value || entity?.labels?.en?.value || entity?.id || "";
    }

    function getDescription(entity, lang = "pl") {
        return entity?.descriptions?.[lang]?.value || entity?.descriptions?.en?.value || "";
    }

    function extractClaims(entity) {
        if (!entity?.claims) return [];
        const results = [];
        for (const [pid, statements] of Object.entries(entity.claims)) {
            for (const st of statements) {
                const mv = st.mainsnak;
                if (mv.snaktype !== "value") continue;
                const dt = mv.datatype;
                const dv = mv.datavalue;

                if (dt === "wikibase-item" && dv?.value?.id) {
                    results.push({ pid, type: "entity", targetId: dv.value.id, targetLabel: null });
                } else if (dt === "string" || dt === "url" || dt === "external-id") {
                    results.push({ pid, type: "literal", value: dv?.value || "" });
                } else if (dt === "time") {
                    results.push({ pid, type: "literal", value: formatTime(dv?.value) });
                } else if (dt === "quantity") {
                    results.push({ pid, type: "literal", value: dv?.value?.amount || "" });
                } else if (dt === "monolingualtext") {
                    results.push({ pid, type: "literal", value: dv?.value?.text || "" });
                } else if (dt === "commonsMedia") {
                    results.push({ pid, type: "media", value: dv?.value || "" });
                }
            }
        }
        return results;
    }

    function formatTime(tv) {
        if (!tv?.time) return "";
        const m = tv.time.match(/^[+-]?(\d{4})-(\d{2})-(\d{2})/);
        if (!m) return tv.time;
        if (m[2] === "00") return m[1];
        if (m[3] === "00") return `${m[2]}.${m[1]}`;
        return `${m[3]}.${m[2]}.${m[1]}`;
    }

    async function resolvePropertyLabels(pids, lang = "pl") {
        if (!pids.length) return {};
        const chunks = [];
        for (let i = 0; i < pids.length; i += 50) {
            chunks.push(pids.slice(i, i + 50));
        }
        const labels = {};
        for (const chunk of chunks) {
            const url = `${API}?action=wbgetentities&ids=${chunk.join("|")}&languages=${lang}|en&props=labels&format=json&origin=*`;
            const res = await fetch(url);
            const data = await res.json();
            for (const [id, ent] of Object.entries(data.entities || {})) {
                labels[id] = getLabel(ent, lang);
            }
        }
        return labels;
    }

    async function resolveEntityLabels(qids, lang = "pl") {
        if (!qids.length) return {};
        const chunks = [];
        for (let i = 0; i < qids.length; i += 50) {
            chunks.push(qids.slice(i, i + 50));
        }
        const labels = {};
        for (const chunk of chunks) {
            const url = `${API}?action=wbgetentities&ids=${chunk.join("|")}&languages=${lang}|en&props=labels|descriptions&format=json&origin=*`;
            const res = await fetch(url);
            const data = await res.json();
            for (const [id, ent] of Object.entries(data.entities || {})) {
                labels[id] = { label: getLabel(ent, lang), description: getDescription(ent, lang) };
            }
        }
        return labels;
    }

    function getImageUrl(filename) {
        if (!filename) return null;
        return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=300`;
    }

    function buildGraph(centralEntity, selectedClaims, propertyLabels, entityLabels, lang = "en") {
        const centralLabel = getLabel(centralEntity, lang);
        const centralDesc = getDescription(centralEntity, lang);
        const centralId = centralEntity.id;

        const nodes = [{
            id: centralId,
            label: centralLabel,
            category: "central",
            description: centralDesc,
            salience: 1.0,
            wikidataId: centralId
        }];

        const links = [];
        const categories = {
            central: { label: "Centralna encja", color: "#667eea" },
            entity: { label: "Powiązane", color: "#00b894" }
        };

        const seen = new Set([centralId]);

        for (const claim of selectedClaims) {
            if (claim.type !== "entity") continue;
            const tid = claim.targetId;
            if (!seen.has(tid)) {
                seen.add(tid);
                const info = entityLabels[tid] || {};
                nodes.push({
                    id: tid,
                    label: info.label || tid,
                    category: "entity",
                    description: info.description || "",
                    salience: 0.7,
                    wikidataId: tid
                });
            }
            links.push({
                source: centralId,
                target: tid,
                label: propertyLabels[claim.pid] || claim.pid
            });
        }

        return {
            title: centralLabel,
            categories,
            nodes,
            links
        };
    }

    function mergeIntoGraph(graphState, entity, selectedClaims, propertyLabels, entityLabels, lang = "en") {
        const entityId = entity.id;
        const entityLabel = getLabel(entity, lang);
        const entityDesc = getDescription(entity, lang);

        const nodeIds = new Set(graphState.nodes.map(n => n.id));
        const linkKeys = new Set(graphState.links.map(l => `${l.source}|${l.target}|${l.label}`));

        if (!nodeIds.has(entityId)) {
            graphState.nodes.push({
                id: entityId,
                label: entityLabel,
                category: "explored",
                description: entityDesc,
                salience: 1.0,
                wikidataId: entityId
            });
            nodeIds.add(entityId);
        }

        if (!graphState.categories.explored) {
            graphState.categories.explored = { label: "Eksplorowane", color: "#667eea" };
        }
        if (!graphState.categories.entity) {
            graphState.categories.entity = { label: "Powiązane", color: "#00b894" };
        }

        for (const claim of selectedClaims) {
            if (claim.type !== "entity") continue;
            const tid = claim.targetId;

            if (!nodeIds.has(tid)) {
                const info = entityLabels[tid] || {};
                graphState.nodes.push({
                    id: tid,
                    label: info.label || tid,
                    category: "entity",
                    description: info.description || "",
                    salience: 0.7,
                    wikidataId: tid
                });
                nodeIds.add(tid);
            }

            const linkKey = `${entityId}|${tid}|${propertyLabels[claim.pid] || claim.pid}`;
            if (!linkKeys.has(linkKey)) {
                graphState.links.push({
                    source: entityId,
                    target: tid,
                    label: propertyLabels[claim.pid] || claim.pid
                });
                linkKeys.add(linkKey);
            }
        }

        if (!graphState.title) {
            graphState.title = entityLabel;
        }

        return graphState;
    }

    return { search, getEntity, getLabel, getDescription, extractClaims, resolvePropertyLabels, resolveEntityLabels, getImageUrl, buildGraph, mergeIntoGraph };
})();
