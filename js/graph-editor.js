const GraphEditor = (() => {
    let editMode = null; // null | { type: 'node'|'link', action: 'add'|'edit', id?, source?, target?, label? }
    let confirmCallback = null;

    // Helpers
    function slugify(text) {
        return text.toLowerCase()
            .replace(/[ąà]/g, 'a').replace(/[ćč]/g, 'c').replace(/[ęè]/g, 'e')
            .replace(/[łl]/g, 'l').replace(/[ńñ]/g, 'n').replace(/[óò]/g, 'o')
            .replace(/[śš]/g, 's').replace(/[źżž]/g, 'z')
            .replace(/[^a-z0-9]+/g, '_')
            .replace(/^_|_$/g, '');
    }

    function getData() {
        return Editor.getCurrentData() || { title: "", categories: {}, nodes: [], links: [] };
    }

    function applyData(data) {
        Editor.loadData(data);
    }

    function openModal(id) {
        document.getElementById(id).classList.add('active');
    }

    function closeModal(id) {
        document.getElementById(id).classList.remove('active');
        editMode = null;
    }

    function populateCategories(selectEl, data) {
        selectEl.innerHTML = '<option value="">-- Wybierz kategorię --</option>';
        for (const [key, cat] of Object.entries(data.categories || {})) {
            const opt = document.createElement('option');
            opt.value = key;
            opt.textContent = cat.label;
            selectEl.appendChild(opt);
        }
    }

    function populateNodes(selectEl, data, excludeId) {
        selectEl.innerHTML = '<option value="">-- Wybierz węzeł --</option>';
        for (const n of data.nodes) {
            if (n.id === excludeId) continue;
            const opt = document.createElement('option');
            opt.value = n.id;
            opt.textContent = n.label;
            selectEl.appendChild(opt);
        }
    }

    // Node modal
    function openAddNodeModal() {
        const data = getData();
        editMode = { type: 'node', action: 'add' };
        document.getElementById('nodeModalTitle').textContent = 'Dodaj węzeł';
        document.getElementById('nodeForm').reset();
        document.getElementById('nodeId').value = '';
        document.getElementById('nodeId').readOnly = false;
        document.getElementById('salienceValue').textContent = '0.5';
        document.getElementById('nodeSalience').value = 0.5;
        populateCategories(document.getElementById('nodeCategory'), data);
        openModal('nodeModal');
        document.getElementById('nodeLabel').focus();
    }

    function openEditNodeModal(nodeId) {
        const data = getData();
        const node = data.nodes.find(n => n.id === nodeId);
        if (!node) return;
        editMode = { type: 'node', action: 'edit', id: nodeId };
        document.getElementById('nodeModalTitle').textContent = 'Edytuj węzeł';
        populateCategories(document.getElementById('nodeCategory'), data);
        document.getElementById('nodeId').value = node.id;
        document.getElementById('nodeId').readOnly = true;
        document.getElementById('nodeLabel').value = node.label;
        document.getElementById('nodeCategory').value = node.category || '';
        document.getElementById('nodeDescription').value = node.description || '';
        document.getElementById('nodeSalience').value = node.salience != null ? node.salience : 0.5;
        document.getElementById('salienceValue').textContent = document.getElementById('nodeSalience').value;
        openModal('nodeModal');
        document.getElementById('nodeLabel').focus();
    }

    function handleNodeSubmit(e) {
        e.preventDefault();
        const data = getData();
        const id = document.getElementById('nodeId').value.trim();
        const label = document.getElementById('nodeLabel').value.trim();
        const category = document.getElementById('nodeCategory').value;
        const description = document.getElementById('nodeDescription').value.trim();
        const salience = parseFloat(document.getElementById('nodeSalience').value);

        if (!label) return;
        const finalId = id || slugify(label);
        if (!finalId) return;

        if (editMode.action === 'add') {
            if (data.nodes.some(n => n.id === finalId)) {
                alert('Węzeł o takim ID już istnieje: ' + finalId);
                return;
            }
            data.nodes.push({ id: finalId, label, category, description, salience });
        } else {
            const node = data.nodes.find(n => n.id === editMode.id);
            if (node) {
                node.label = label;
                node.category = category;
                node.description = description;
                node.salience = salience;
            }
        }
        applyData(data);
        closeModal('nodeModal');
    }

    // Link modal
    function openAddLinkModal(preSource) {
        const data = getData();
        editMode = { type: 'link', action: 'add' };
        document.getElementById('linkModalTitle').textContent = 'Dodaj połączenie';
        document.getElementById('linkForm').reset();
        populateNodes(document.getElementById('linkSource'), data);
        populateNodes(document.getElementById('linkTarget'), data);
        if (preSource) document.getElementById('linkSource').value = preSource;
        openModal('linkModal');
        document.getElementById('linkSource').focus();
    }

    function openEditLinkModal(source, target, label) {
        const data = getData();
        editMode = { type: 'link', action: 'edit', source, target, label };
        document.getElementById('linkModalTitle').textContent = 'Edytuj połączenie';
        populateNodes(document.getElementById('linkSource'), data);
        populateNodes(document.getElementById('linkTarget'), data);
        document.getElementById('linkSource').value = source;
        document.getElementById('linkTarget').value = target;
        document.getElementById('linkLabel').value = label || '';
        openModal('linkModal');
    }

    function handleLinkSubmit(e) {
        e.preventDefault();
        const data = getData();
        const source = document.getElementById('linkSource').value;
        const target = document.getElementById('linkTarget').value;
        const label = document.getElementById('linkLabel').value.trim();

        if (!source || !target) return;
        if (source === target) {
            alert('Węzeł źródłowy i docelowy muszą być różne.');
            return;
        }

        if (editMode.action === 'edit') {
            const idx = findLinkIndex(data, editMode.source, editMode.target, editMode.label);
            if (idx >= 0) {
                data.links[idx] = { source, target, label };
            }
        } else {
            data.links.push({ source, target, label });
        }
        applyData(data);
        closeModal('linkModal');
    }

    // Delete
    function openDeleteNodeConfirm(nodeId) {
        const data = getData();
        const node = data.nodes.find(n => n.id === nodeId);
        if (!node) return;
        const linkedCount = data.links.filter(l => {
            const s = typeof l.source === 'object' ? l.source.id : l.source;
            const t = typeof l.target === 'object' ? l.target.id : l.target;
            return s === nodeId || t === nodeId;
        }).length;
        let msg = `Czy na pewno chcesz usunąć węzeł "${node.label}"?`;
        if (linkedCount > 0) msg += ` Zostaną usunięte też ${linkedCount} powiązane połączenia.`;
        document.getElementById('confirmMessage').textContent = msg;
        confirmCallback = () => {
            data.nodes = data.nodes.filter(n => n.id !== nodeId);
            data.links = data.links.filter(l => {
                const s = typeof l.source === 'object' ? l.source.id : l.source;
                const t = typeof l.target === 'object' ? l.target.id : l.target;
                return s !== nodeId && t !== nodeId;
            });
            applyData(data);
            InfoPanel.close();
        };
        openModal('confirmModal');
    }

    function openDeleteLinkConfirm(source, target, label) {
        const data = getData();
        document.getElementById('confirmMessage').textContent =
            `Czy na pewno chcesz usunąć połączenie "${label || '(bez etykiety)'}"?`;
        confirmCallback = () => {
            const idx = findLinkIndex(data, source, target, label);
            if (idx >= 0) data.links.splice(idx, 1);
            applyData(data);
        };
        openModal('confirmModal');
    }

    function findLinkIndex(data, source, target, label) {
        return data.links.findIndex(l => {
            const s = typeof l.source === 'object' ? l.source.id : l.source;
            const t = typeof l.target === 'object' ? l.target.id : l.target;
            return s === source && t === target && l.label === label;
        });
    }

    // Category modal
    function openCategoryModal() {
        document.getElementById('categoryForm').reset();
        document.getElementById('categoryKey').value = '';
        document.getElementById('categoryColor').value = randomColor();
        document.getElementById('categoryColorHex').textContent = document.getElementById('categoryColor').value;
        document.getElementById('categoryModalTitle').textContent = 'Dodaj kategorię';
        renderCategoryList();
        openModal('categoryModal');
        document.getElementById('categoryLabel').focus();
    }

    function randomColor() {
        const colors = ['#667eea', '#e17055', '#00b894', '#fdcb6e', '#6c5ce7', '#00cec9', '#e84393', '#0984e3', '#d63031', '#55efc4'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    function renderCategoryList() {
        const data = getData();
        const el = document.getElementById('categoryList');
        const entries = Object.entries(data.categories || {});
        if (!entries.length) {
            el.innerHTML = '<p class="form-hint">Brak kategorii w grafie.</p>';
            return;
        }
        el.innerHTML = '<h4 class="category-list-title">Istniejące kategorie</h4>' +
            entries.map(([key, cat]) =>
                `<div class="category-list-item">` +
                `<span class="cat-dot" style="background:${cat.color}"></span>` +
                `<span>${cat.label}</span>` +
                `<span class="form-hint">(${key})</span>` +
                `<button type="button" class="btn-cat-del" data-delete-cat="${key}">&times;</button>` +
                `</div>`
            ).join('');
    }

    function handleCategorySubmit(e) {
        e.preventDefault();
        const data = getData();
        const label = document.getElementById('categoryLabel').value.trim();
        const key = document.getElementById('categoryKey').value.trim() || slugify(label);
        const color = document.getElementById('categoryColor').value;

        if (!label || !key) return;
        if (!data.categories) data.categories = {};
        if (data.categories[key]) {
            alert('Kategoria o takim kluczu już istnieje: ' + key);
            return;
        }
        data.categories[key] = { label, color };
        applyData(data);

        // Reset form but keep modal open
        document.getElementById('categoryLabel').value = '';
        document.getElementById('categoryKey').value = '';
        document.getElementById('categoryColor').value = randomColor();
        document.getElementById('categoryColorHex').textContent = document.getElementById('categoryColor').value;
        renderCategoryList();
    }

    function deleteCategory(key) {
        const data = getData();
        if (!data.categories || !data.categories[key]) return;
        const usedBy = data.nodes.filter(n => n.category === key).length;
        if (usedBy > 0) {
            alert(`Nie można usunąć — ${usedBy} węzłów używa tej kategorii.`);
            return;
        }
        delete data.categories[key];
        applyData(data);
        renderCategoryList();
    }

    // Auto-ID from label
    function setupAutoId() {
        document.getElementById('nodeLabel').addEventListener('input', (e) => {
            if (editMode && editMode.action === 'add') {
                document.getElementById('nodeId').value = slugify(e.target.value);
            }
        });
        document.getElementById('categoryLabel').addEventListener('input', (e) => {
            document.getElementById('categoryKey').value = slugify(e.target.value);
        });
    }

    function init() {
        // Modal close handlers
        ['nodeModal', 'linkModal', 'confirmModal', 'categoryModal'].forEach(id => {
            const overlay = document.getElementById(id);
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) closeModal(id);
            });
        });
        document.getElementById('nodeModalClose').addEventListener('click', () => closeModal('nodeModal'));
        document.getElementById('linkModalClose').addEventListener('click', () => closeModal('linkModal'));
        document.getElementById('categoryModalClose').addEventListener('click', () => closeModal('categoryModal'));
        document.getElementById('confirmCancel').addEventListener('click', () => closeModal('confirmModal'));
        document.getElementById('confirmOk').addEventListener('click', () => {
            if (confirmCallback) confirmCallback();
            closeModal('confirmModal');
            confirmCallback = null;
        });

        // Forms
        document.getElementById('nodeForm').addEventListener('submit', handleNodeSubmit);
        document.getElementById('linkForm').addEventListener('submit', handleLinkSubmit);

        // Toolbar buttons
        document.getElementById('btnAddNode').addEventListener('click', openAddNodeModal);
        document.getElementById('btnAddLink').addEventListener('click', () => openAddLinkModal());
        document.getElementById('btnAddCategory').addEventListener('click', openCategoryModal);

        // Category form
        document.getElementById('categoryForm').addEventListener('submit', handleCategorySubmit);
        document.getElementById('categoryColor').addEventListener('input', (e) => {
            document.getElementById('categoryColorHex').textContent = e.target.value;
        });
        document.getElementById('nodeCategoryAdd').addEventListener('click', (e) => {
            e.preventDefault();
            closeModal('nodeModal');
            openCategoryModal();
        });

        // Delegated: delete category button
        document.addEventListener('click', (e) => {
            if (e.target.dataset.deleteCat) {
                deleteCategory(e.target.dataset.deleteCat);
            }
        });

        // Salience slider
        document.getElementById('nodeSalience').addEventListener('input', (e) => {
            document.getElementById('salienceValue').textContent = e.target.value;
        });

        // Auto-ID
        setupAutoId();

        // Delegated clicks for info panel edit/delete buttons
        document.addEventListener('click', (e) => {
            const btn = e.target;
            if (btn.id === 'infoEditNode') {
                const nodeId = btn.dataset.nodeId;
                if (nodeId) openEditNodeModal(nodeId);
            }
            if (btn.id === 'infoDeleteNode') {
                const nodeId = btn.dataset.nodeId;
                if (nodeId) openDeleteNodeConfirm(nodeId);
            }
            if (btn.dataset.editLink) {
                openEditLinkModal(btn.dataset.source, btn.dataset.target, btn.dataset.label);
            }
            if (btn.dataset.deleteLink) {
                openDeleteLinkConfirm(btn.dataset.source, btn.dataset.target, btn.dataset.label);
            }
        });

        // Escape key closes modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                ['nodeModal', 'linkModal', 'confirmModal', 'categoryModal'].forEach(id => {
                    if (document.getElementById(id).classList.contains('active')) closeModal(id);
                });
            }
        });
    }

    return { init, openAddNodeModal, openEditNodeModal, openAddLinkModal, openEditLinkModal, openDeleteNodeConfirm, openDeleteLinkConfirm };
})();
