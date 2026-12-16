<%*

if (window._autoJumpRef) {

app.workspace.offref(window._autoJumpRef);

}
// 目標標題名稱（不需含 ##）

const TARGET_KEYWORD = "總結";
window._autoJumpRef = app.workspace.on('file-open', async (file) => {

if (!file || file.extension !== 'md') return;
const performJump = () => {
    const view = app.workspace.getActiveViewOfType(app.workspace.getActiveFileView()?.constructor);
    if (!view || !view.editor) return false;

    const editor = view.editor;
    let targetLine = -1;

    // 1. 快取比對
    const cache = app.metadataCache.getFileCache(file);
    if (cache?.headings) {
        const h = cache.headings.find(item => item.heading.trim() === TARGET_KEYWORD || item.heading.includes(TARGET_KEYWORD));
        if (h) targetLine = h.position.start.line;
    }

    // 2. 逐行比對
    if (targetLine === -1) {
        const lineCount = editor.lineCount();
        for (let i = 0; i < lineCount; i++) {
            const text = editor.getLine(i);
            if (text.includes(TARGET_KEYWORD)) {
                targetLine = i;
                break;
            }
        }
    }

    if (targetLine !== -1) {
        editor.setCursor({ line: targetLine, ch: 0 });

        // 取得可捲動容器
        const scroller = view.containerEl.querySelector('.cm-scroller');
        const cm = editor.cm;

        if (cm && scroller) {
            const linePos = cm.state.doc.line(targetLine + 1).from;
            const lineBlock = cm.lineBlockAt(linePos);

            // 強制頂端對齊（直接覆蓋 scrollTop）
            scroller.scrollTop = lineBlock.top;
            return true;
        }
    }
    return false;
};

// 透過多重延遲（100ms, 300ms, 600ms）確保在所有 DOM 與外掛渲染完成後，強制貼頂
setTimeout(performJump, 100);
setTimeout(performJump, 300);
setTimeout(performJump, 600);
});

%>