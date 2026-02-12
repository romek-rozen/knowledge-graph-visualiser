const Resizer = (() => {
    let isResizing = false;

    function init() {
        const resizer = document.getElementById("resizer");
        const editorPanel = document.querySelector(".editor-panel");

        resizer.addEventListener("mousedown", (e) => {
            isResizing = true;
            resizer.classList.add("active");
            e.preventDefault();
        });

        document.addEventListener("mousemove", (e) => {
            if (!isResizing) return;
            const newWidth = e.clientX;
            const minW = 200;
            const maxW = window.innerWidth - 300;
            editorPanel.style.width = Math.max(minW, Math.min(maxW, newWidth)) + "px";
        });

        document.addEventListener("mouseup", () => {
            if (isResizing) {
                isResizing = false;
                resizer.classList.remove("active");
                const data = Editor.getCurrentData();
                if (data) GraphRenderer.render(data);
            }
        });
    }

    return { init };
})();
