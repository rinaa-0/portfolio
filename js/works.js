(() => {

  const list = document.querySelector('.works__list');
  const modal = document.querySelector('#work-modal');
  const content = document.querySelector('#modal-content');

  // 配列から <li>…</li> をまとめて作る小さな道具
  const items = (cls, arr) => arr.map(t => `<li class="${cls}">${t}</li>`).join('');


  /* ---------- 1. カードを作る ---------- */
  list.innerHTML = works.map(w => `
  <li class="works__item" data-category="${w.category}">
    <article class="work-card">
      <div class="work-card__media">
        <span class="work-card__category">${w.category}</span>
        <img class="work-card__image ${w.category !== 'Web' ? 'work-card__image--contain' : ''}" loading="lazy" decoding="async" src="${w.thumb}" alt="${w.thumbAlt}">
      </div>
      <p class="work-card__label">${w.label}</p>
      <h3 class="work-card__title">
        <!-- カード全体がクリックできるボタン(CSSで全面に広げている) -->
        <button type="button" class="work-card__open" data-work-id="${w.id}">${w.title}</button>
      </h3>
      <ul class="work-card__tags">${items('work-card__tag', w.tags)}</ul>
    </article>
  </li>`).join('');


  /* ---------- 2. モーダルの中身を作る ---------- */
  function buildModal(w) {
    const features = w.features || [];
    const galleries = w.galleries || [];
    const backgrounds = w.background || [];
    return `
    <header class="modal__header">
      <span class="modal__category">${w.category}</span>
      <p class="modal__label">${w.label}</p>
      <div class="modal__titlebar">
        <h2 class="modal__title" id="modal-title">${w.title}</h2>
        <ul class="modal__tags">${items('modal__tag', w.tags)}</ul>
      </div>
      <button type="button" class="zoom" data-src="${w.image}" data-alt="${w.imageAlt}"><img class="modal__image" decoding="async" src="${w.image}" alt="${w.imageAlt}"></button>
      ${w.summary ? `<p class="modal__summary">${w.summary}</p>` : ''}
      ${w.link ? `<a class="modal__link" href="${w.link}" target="_blank" rel="noopener noreferrer"><span class="modal__link-text"><span>作品はこちら</span><span>View Site</span></span></a>` : ''}    </header>

<div class="modal__info">
      <section class="info-card">
        <h3 class="info-card__title">Timeline <span class="info-card__value">${w.timeline}</span></h3>
        ${w.role ? `<h3 class="info-card__title">Role <span class="info-card__value">${w.role}</span></h3>` : ''}
        <h3 class="info-card__title">Tools</h3>
        <ul class="info-card__chips">${items('info-card__chip', w.tools)}</ul>
        <h3 class="info-card__title">Target</h3>
        <p class="info-card__text">${w.target}</p>
      </section>

      ${backgrounds.length ? `
      <section class="info-card">
        <h3 class="info-card__title">Background</h3>
        ${backgrounds.map(p => `<p class="info-card__text">${p}</p>`).join('')}
      </section>` : ''}

      ${features.length ? `
      <section class="info-card info-card--features">
        <h3 class="info-card__title">Features</h3>
        <ul class="info-card__features">
          ${features.map(f => `<li class="feature"><h4 class="feature__title">${f.title}</h4><p class="feature__text">${f.text}</p></li>`).join('')}
        </ul>
      </section>` : ''}
    </div>

    ${galleries.map(g => `
    <section class="modal__gallery">
      <h3 class="modal__gallery-title">${g.title}</h3>
      <ul class="modal__gallery-list">
        ${g.images.map(i => `<li><button type="button" class="zoom" data-src="${i.src}" data-alt="${i.alt}"><img loading="lazy" decoding="async" src="${i.src}" alt="${i.alt}"></button></li>`).join('')}
      </ul>
    </section>`).join('')}`;
  }

  /* ---------- 3. 開く・閉じる ---------- */
  list.addEventListener('click', (e) => {
    const btn = e.target.closest('.work-card__open');
    if (!btn) return;                                          // カード以外は無視

    const w = works.find(x => x.id === btn.dataset.workId);    // idで作品を探す
    content.innerHTML = buildModal(w);
    modal.showModal();                                         // 先にモーダルを表示する

    // 表示した直後に、modal本体とcontentの両方をいちばん上に戻す
    modal.scrollTop = 0;
    content.scrollTop = 0;
  });

  modal.querySelector('.modal__close').addEventListener('click', () => modal.close());

  // 暗い背景(dialog自身)をクリックしたら閉じる
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });


  /* ---------- 4. 「‹ ›」で横にスライド ---------- */
  document.querySelector('.works__next')?.addEventListener('click', () =>
    list.scrollBy({ left: list.clientWidth, behavior: 'smooth' }));
  document.querySelector('.works__prev')?.addEventListener('click', () =>
    list.scrollBy({ left: -list.clientWidth, behavior: 'smooth' }));

  /* ---------- 5. 画像クリックで拡大表示 ---------- */
  // 拡大表示用のdialogが、HTMLに無ければJSで作る(貼り忘れても動く)
  if (!document.querySelector('#lightbox')) {
    document.body.insertAdjacentHTML('beforeend', `
    <dialog class="lightbox" id="lightbox" aria-label="画像の拡大表示">
      <button class="lightbox__close" type="button" aria-label="閉じる">×</button>
      <img class="lightbox__image" src="" alt="">
    </dialog>`);
  }
  const lightbox = document.querySelector('#lightbox');
  const lightboxImg = lightbox.querySelector('.lightbox__image');

  // モーダルの中の「.zoom」(画像のボタン)が押されたら
  content.addEventListener('click', (e) => {
    const zoom = e.target.closest('.zoom');
    if (!zoom) return;
    lightboxImg.src = zoom.dataset.src;   // ボタンに書いた data-src の画像を
    lightboxImg.alt = zoom.dataset.alt;
    lightbox.showModal();                 // もう1つのdialogで、全面に表示
  });

  // 拡大表示は、どこを押しても閉じる(Escでも閉じる)
  lightbox.addEventListener('click', () => lightbox.close());

})();