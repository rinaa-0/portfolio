
/* ---------- メニューを閉じる処理(何度も使うので関数にまとめる) ---------- */

function closeMenu() {
    const header = document.querySelector('.header');
    const toggle = document.querySelector('.header__toggle');
    if (!header || !toggle) return;  // ヘッダーがまだ無ければ何もしない

    header.classList.remove('is-open');                 // 開いた状態を解除
    document.body.classList.remove('is-menu-open');     // 背面のスクロール固定も解除
    toggle.setAttribute('aria-expanded', 'false');      // 「閉じている」と伝える
    toggle.setAttribute('aria-label', 'メニューを開く');
}


/* ---------- クリックされたときの処理 ---------- */

// ページのどこがクリックされても、まずここに来る
document.addEventListener('click', (e) => {

    // e.target … 実際にクリックされた要素
    // .closest('.xxx') … その要素自身か、親をさかのぼって .xxx を探す
    const toggle = e.target.closest('.header__toggle');
    const link = e.target.closest('.header__link');

    // --- ハンバーガーボタンが押されたとき ---
    if (toggle) {
        const header = document.querySelector('.header');

        // is-open を付けたり外したりする(toggle = あれば外す、なければ付ける)
        const isOpen = header.classList.toggle('is-open');

        // 背面のスクロールを止める / 戻す
        document.body.classList.toggle('is-menu-open', isOpen);

        // 状態に合わせて、ボタンの説明も更新する
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
        return;
    }

    // --- メニュー内のリンクが押されたとき ---
    // (閉じないと、ページ内リンクで移動してもメニューが残ってしまう)
    if (link) {
        closeMenu();
    }
});

/* ---------- Escキーで閉じる ---------- */

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeMenu();
    }
});