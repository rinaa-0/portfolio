/* スクロールして画面に入ったら、ふわっと表示する
   HTMLに class を書かなくていいように、対象はここで一覧にしている
   (works.js より後に読み込むこと。カードを作り終えてから探すため) */
(() => {
    const targets = document.querySelectorAll([
        '.section-header', '.page-header', '.works__item', '.about_left', '.about_right',
        '.strengths__item', '.design_header', '.development_header', '.skill_card',
        '.contact_p', '.contact__mail'
    ].join(','));

    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;          // まだ画面に入っていない
            entry.target.classList.add('is-visible');   // 入ったら表示
            io.unobserve(entry.target);                 // 1回表示したら、もう見張らない
        });
    }, { rootMargin: '0px 0px -10% 0px' });         // 画面の下から10%入ったら

    targets.forEach((el) => {
        // 同じ親の中で何番目か → 0.08秒ずつ遅らせる(最大0.4秒)
        const i = [...el.parentElement.children].indexOf(el);
        el.style.setProperty('--delay', `${Math.min(i, 5) * 0.08}s`);

        el.classList.add('reveal');                   // 最初は隠す
        io.observe(el);
    });
})();