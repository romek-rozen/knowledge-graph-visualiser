// Initialize all modules
InfoPanel.init();
Editor.init();
Toolbar.init();
GraphEditor.init();
Resizer.init();

// Load from URL hash or example data
const hashData = Editor.loadFromHash();
Editor.loadData(hashData || EXAMPLE_DATA);
