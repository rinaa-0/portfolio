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

// サイト名を一文字ずつ表示
document.querySelectorAll('.js-split-text').forEach((el) => {
    let delayIndex = 0;

    const wrapTextNodes = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
            const frag = document.createDocumentFragment();
            const text = node.textContent.replace(/\s+/g, ' ');
            for (const ch of text) {
                if (ch === ' ') {
                    frag.appendChild(document.createTextNode(' '));
                } else {
                    const span = document.createElement('span');
                    span.className = 'char';
                    span.textContent = ch;
                    span.style.animationDelay = `${0.2 + delayIndex * 0.05}s`;
                    delayIndex++;
                    frag.appendChild(span);
                }
            }
            node.replaceWith(frag);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
            Array.from(node.childNodes).forEach(wrapTextNodes);
        }
    };

    Array.from(el.childNodes).forEach(wrapTextNodes);
});


document.addEventListener('DOMContentLoaded', () => {
    const modal = document.querySelector('.modal');
    const scrollContainer = document.querySelector('.modal__scroll');
    if (!modal || !scrollContainer) return;

    const modalObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                modalObserver.unobserve(entry.target);
            }
        });
    }, {
        root: scrollContainer,
        threshold: 0.12
    });

    const attrObserver = new MutationObserver(() => {
        if (modal.hasAttribute('open')) {
            scrollContainer.scrollTop = 0;
            const targets = modal.querySelectorAll('.info-card, .modal__gallery-title, .modal__gallery-list li');
            targets.forEach((el) => {
                el.classList.remove('is-visible');
                modalObserver.observe(el);
            });
        }
    });

    attrObserver.observe(modal, { attributes: true, attributeFilter: ['open'] });
});