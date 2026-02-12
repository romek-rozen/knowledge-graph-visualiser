const GraphRenderer = (() => {
    let simulation = null;
    let labelsVisible = true;
    let activeFilter = "all";

    const graphSvg = () => d3.select("#graph");
    const tooltipEl = () => document.getElementById("tooltip");

    function nodeSize(d, links) {
        const count = links.filter(l =>
            (typeof l.source === "object" ? l.source.id : l.source) === d.id ||
            (typeof l.target === "object" ? l.target.id : l.target) === d.id
        ).length;
        const base = Math.max(10, Math.min(25, 8 + count * 2));
        if (d.salience != null) {
            return base * (0.6 + d.salience * 0.6);
        }
        return base;
    }

    function buildLegend(categories) {
        const legendEl = document.getElementById("legend");
        legendEl.innerHTML = "";
        for (const [key, cat] of Object.entries(categories)) {
            const item = document.createElement("div");
            item.className = "legend-item";
            item.innerHTML = `<div class="legend-dot" style="background:${cat.color}"></div><span>${cat.label}</span>`;
            item.addEventListener("click", () => {
                const filter = document.getElementById("categoryFilter");
                filter.value = key;
                filter.dispatchEvent(new Event("change"));
            });
            legendEl.appendChild(item);
        }
    }

    function buildCategoryFilter(categories) {
        const filterEl = document.getElementById("categoryFilter");
        filterEl.innerHTML = '<option value="all">Wszystkie kategorie</option>';
        for (const [key, cat] of Object.entries(categories)) {
            const opt = document.createElement("option");
            opt.value = key;
            opt.textContent = cat.label;
            filterEl.appendChild(opt);
        }
        filterEl.value = activeFilter;
        return filterEl;
    }

    function render(data) {
        const svg = graphSvg();
        svg.selectAll("*").remove();

        const container = document.querySelector(".graph-panel");
        const width = container.clientWidth;
        const height = container.clientHeight;
        const categories = data.categories || {};

        document.getElementById("graphTitle").textContent = data.title || "";
        buildLegend(categories);
        const filterEl = buildCategoryFilter(categories);

        const nodes = data.nodes.map(n => ({ ...n }));
        const links = data.links.map(l => ({ ...l }));

        const g = svg.append("g");

        // Zoom
        const zoom = d3.zoom()
            .scaleExtent([0.1, 4])
            .on("zoom", (event) => g.attr("transform", event.transform));
        svg.call(zoom);

        // Arrow marker
        svg.append("defs").append("marker")
            .attr("id", "arrow")
            .attr("viewBox", "0 -5 10 10")
            .attr("refX", 10).attr("refY", 0)
            .attr("markerWidth", 6).attr("markerHeight", 6)
            .attr("orient", "auto")
            .append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", "#aaa");

        // Links
        const link = g.append("g").selectAll("line")
            .data(links).enter().append("line")
            .attr("class", "link")
            .attr("stroke", "#666")
            .attr("stroke-width", 2)
            .attr("marker-end", "url(#arrow)");

        const linkLabel = g.append("g").selectAll("text")
            .data(links).enter().append("text")
            .attr("class", "link-label")
            .text(d => d.label);

        // Nodes
        const tip = tooltipEl();
        const node = g.append("g").selectAll("circle")
            .data(nodes).enter().append("circle")
            .attr("class", "node")
            .attr("r", d => nodeSize(d, links))
            .attr("fill", d => (categories[d.category] || {}).color || "#999")
            .attr("stroke", "rgba(255,255,255,0.25)").attr("stroke-width", 1.5)
            .call(d3.drag()
                .on("start", (e, d) => { if (!e.active) simulation.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
                .on("drag", (e, d) => { d.fx = e.x; d.fy = e.y; })
                .on("end", (e, d) => { if (!e.active) simulation.alphaTarget(0); d.fx = null; d.fy = null; })
            )
            .on("mouseover", (e, d) => {
                tip.style.opacity = 1;
                let tipHtml = `<strong>${d.label}</strong><br>${d.description || ""}`;
                if (d.salience != null) tipHtml += `<br><small>Istotność: ${d.salience}</small>`;
                tip.innerHTML = tipHtml;
                tip.style.left = (e.pageX + 12) + "px";
                tip.style.top = (e.pageY - 12) + "px";
            })
            .on("mousemove", (e) => {
                tip.style.left = (e.pageX + 12) + "px";
                tip.style.top = (e.pageY - 12) + "px";
            })
            .on("mouseout", () => { tip.style.opacity = 0; })
            .on("click", (e, d) => {
                e.stopPropagation();
                InfoPanel.show(d, data);
            });

        const nodeLabel = g.append("g").selectAll("text")
            .data(nodes).enter().append("text")
            .attr("class", "node-label")
            .attr("text-anchor", "middle")
            .attr("dy", d => nodeSize(d, links) + 14)
            .text(d => d.label)
            .style("opacity", labelsVisible ? 1 : 0);

        linkLabel.style("opacity", labelsVisible ? 1 : 0);

        // Simulation
        simulation = d3.forceSimulation(nodes)
            .force("link", d3.forceLink(links).id(d => d.id).distance(120))
            .force("charge", d3.forceManyBody().strength(-350))
            .force("center", d3.forceCenter(width / 2, height / 2))
            .force("collision", d3.forceCollide().radius(d => nodeSize(d, links) + 5))
            .on("tick", () => {
                link.attr("x1", d => d.source.x).attr("y1", d => d.source.y)
                    .attr("x2", d => {
                        const dx = d.target.x - d.source.x, dy = d.target.y - d.source.y;
                        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
                        return d.target.x - (dx / dist) * nodeSize(d.target, links);
                    })
                    .attr("y2", d => {
                        const dx = d.target.x - d.source.x, dy = d.target.y - d.source.y;
                        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
                        return d.target.y - (dy / dist) * nodeSize(d.target, links);
                    });
                linkLabel.attr("x", d => (d.source.x + d.target.x) / 2)
                         .attr("y", d => (d.source.y + d.target.y) / 2);
                node.attr("cx", d => d.x).attr("cy", d => d.y);
                nodeLabel.attr("x", d => d.x).attr("y", d => d.y);
            });

        // Category filter
        filterEl.onchange = function () {
            activeFilter = this.value;
            const cat = this.value;
            node.style("opacity", d => cat === "all" || d.category === cat ? 1 : 0.15);
            nodeLabel.style("opacity", d => (cat === "all" || d.category === cat) && labelsVisible ? 1 : 0);
            link.style("opacity", d => {
                if (cat === "all") return 0.5;
                return (d.source.category === cat || d.target.category === cat) ? 0.5 : 0.05;
            });
            linkLabel.style("opacity", d => {
                if (!labelsVisible) return 0;
                if (cat === "all") return 1;
                return (d.source.category === cat || d.target.category === cat) ? 1 : 0;
            });
        };

        // Reset
        document.getElementById("btnReset").onclick = () => {
            svg.transition().duration(500).call(zoom.transform, d3.zoomIdentity);
            simulation.alpha(0.5).restart();
        };

        // Toggle labels
        document.getElementById("btnLabels").onclick = () => {
            labelsVisible = !labelsVisible;
            nodeLabel.style("opacity", labelsVisible ? 1 : 0);
            linkLabel.style("opacity", labelsVisible ? 1 : 0);
        };

        // Background click closes info
        svg.on("click", () => InfoPanel.close());
    }

    return { render };
})();
