/* 絞り込みボタン: カテゴリが違うカードを hidden で隠すだけ */
(() => {
  const buttons = document.querySelectorAll('.filter__button');
  const list = document.querySelector('.works__list');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // 押したボタンだけ「選択中」にする(見た目はCSSの aria-pressed で変わる)
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

      const type = btn.dataset.filter;   // 例: "Web / UI"
      list.querySelectorAll('.works__item').forEach((li) => {
        // All なら全部表示。それ以外はカテゴリが一致しないものを隠す
        li.hidden = type !== 'All' && li.dataset.category !== type;
      });
    });
  });
})();
