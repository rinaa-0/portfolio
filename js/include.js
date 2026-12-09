(async () => {
    const base = new URL('../partials/', document.currentScript.src);

    const parts = [
        { target: '#header', file: 'header.html' },
        { target: '#footer', file: 'footer.html' },
    ];

    await Promise.all(parts.map(async ({ target, file }) => {
        const place = document.querySelector(target);
        if (!place) return;                          // 置き場所が無いページでは何もしない

        const res = await fetch(new URL(file, base));
        if (!res.ok) {                               // ファイルが見つからないとき
            console.warn(`${file} を読み込めませんでした`, res.status);
            return;
        }
        place.innerHTML = await res.text();
    }));
})();