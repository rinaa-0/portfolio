/* 絞り込みボタン: カテゴリが違うカードを hidden で隠し、残ったカードを毎回リセットして時間差でふわっと出す */
(() => {
  const buttons = document.querySelectorAll('.filter__button');
  const list = document.querySelector('.works__list');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // 押したボタンだけ「選択中」にする
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

      const type = btn.dataset.filter;
      const items = [...list.querySelectorAll('.works__item')];

      // 1. まずすべてのカードの表示状態を一旦リセットする
      items.forEach((li) => {
        li.classList.remove('is-visible');
        li.style.transition = 'none'; // リセット時はアニメーションさせず一瞬で消す
      });

      let visibleIndex = 0;

      // 2. 該当するカードだけ残し、時間差（--delay）を振り直す
      items.forEach((li) => {
        const shouldHide = type !== 'All' && li.dataset.category !== type;
        li.hidden = shouldHide;

        if (!shouldHide) {
          li.style.setProperty('--delay', `${Math.min(visibleIndex, 5) * 0.08}s`);
          visibleIndex++;
        }
      });

      // 3. ほんの少しだけ待ってから、元のアニメーション設定に戻して一斉にふわっと開始
      setTimeout(() => {
        items.forEach((li) => {
          if (!li.hidden) {
            li.style.transition = ''; // CSSの transition 設定に戻す
            li.classList.add('is-visible');
          }
        });
      }, 20);
    });
  });
})();