document.addEventListener('DOMContentLoaded', () => {
    const bgTexts = document.querySelectorAll(
        '.works__bg-text, .about__bg-text, .skill__bg-text, .contact__bg-text'
    );

    if (!bgTexts.length) return;

    let ticking = false;

    function updateBgTextPosition() {
        const windowHeight = window.innerHeight;

        bgTexts.forEach((el) => {
            const rect = el.getBoundingClientRect();

            // 画面の近くにある要素だけ計算して負荷を減らす
            if (rect.bottom < -200 || rect.top > windowHeight + 200) return;

            // 画面中央を通過するときの進行度（-1 〜 +1 の範囲）
            const elementCenter = rect.top + rect.height / 2;
            const progress = (elementCenter - windowHeight / 2) / windowHeight;

            // 移動量（最大 80px ほどゆっくり動く。大きくしたい場合は 80 を 120 などに変更）
            const distance = 80;

            // 左配置の Works/Skill は右へ、右配置の About/Contact は左へスライド
            const isLeft = el.classList.contains('works__bg-text') || el.classList.contains('skill__bg-text');
            const moveX = isLeft ? -progress * distance : progress * distance;

            el.style.transform = `translate3d(${moveX.toFixed(1)}px, 0, 0)`;
        });

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateBgTextPosition);
            ticking = true;
        }
    }, { passive: true });

    // 初期表示時にも位置を合わせる
    updateBgTextPosition();
});