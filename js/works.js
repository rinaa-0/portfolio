// =========================================================================
// 即時関数：(() => { ... })();
// ページが読み込まれた瞬間に中の処理を自動実行します。
// ここで作った変数（list や modal など）が他のJSファイルと衝突しないよう閉じ込める役割もあります。
// =========================================================================
(() => {

  // =========================================================================
  // 【準備】HTMLの中から、JavaScriptで操作したい要素を探して変数にしまっておく
  // document.querySelector('セレクタ') は、CSSと同じ書き方でHTML要素を1つ取得します。
  // =========================================================================
  const list = document.querySelector('.works__list');       // 作品カードを並べる箱（<ul>）
  const modal = document.querySelector('#work-modal');       // 作品詳細を表示するモーダル本体（<dialog>）
  const content = document.querySelector('#modal-content');  // モーダルの中身を入れる箱（<div>）

  // 【小さな便利関数】配列（例：['#Webデザイン', '#UI設計']）を受け取って、
  // <li>タグの文字列にまとめて変換する道具です。
  // .map() で配列の要素を1つずつ加工し、.join('') で隙間なくつなげています。
  const items = (cls, arr) => arr.map(t => `<li class="${cls}">${t}</li>`).join('');


  /* ---------- 1. カードを作る ---------- */
  // works-data.js に書かれた作品データ（works配列）を1件ずつ取り出し、
  // テンプレートリテラル（`...`）と ${変数} を使ってHTMLを組み立て、list の中に流し込みます。
  list.innerHTML = works.map(w => `
  <li class="works__item" data-category="${w.category}">
    <article class="work-card">
      <div class="work-card__media">
        <span class="work-card__category">${w.category}</span>
        <!-- 三項演算子（条件 ? 真のとき : 偽のとき）：
             カテゴリが 'Web' 以外なら、画像全体が収まるよう専用クラスを付け足しています -->
        <img class="work-card__image ${w.category !== 'Web' ? 'work-card__image--contain' : ''}" loading="lazy" decoding="async" src="${w.thumb}" alt="${w.thumbAlt}">
      </div>
      <p class="work-card__label">${w.label}</p>
      <h3 class="work-card__title">
        <!-- カード全体がクリックできるボタン(CSSで全面に広げている) -->
        <!-- data-work-id に作品のIDを埋め込んでおき、クリックされたときに「どの作品か」を判別します -->
        <button type="button" class="work-card__open" data-work-id="${w.id}">${w.title}</button>
      </h3>
      <ul class="work-card__tags">${items('work-card__tag', w.tags)}</ul>
    </article>
  </li>`).join('');


  /* ---------- 2. モーダルの中身を作る ---------- */
  // 選ばれた1作品分のデータ（w）を受け取り、モーダル内のHTML文字列を作って返す関数です。
  function buildModal(w) {
    // もし作品データに features / galleries / background が書かれていなくても
    // エラーで止まらないよう、空の配列 [] を代わりに入れて安全対策をしています。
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
      <!-- クリックすると拡大表示（lightbox）できるよう、class="zoom" と画像パスを持たせています -->
      <button type="button" class="zoom" data-src="${w.image}" data-alt="${w.imageAlt}"><img class="modal__image" decoding="async" src="${w.image}" alt="${w.imageAlt}"></button>
      <!-- 論理AND演算子（A && B）：summary が存在するときだけ <p> タグを出力します -->
      ${w.summary ? `<p class="modal__summary">${w.summary}</p>` : ''}
      <!-- 三項演算子：link（公開URL）が設定されている作品だけ「作品はこちら」ボタンを表示します -->
      ${w.link ? `<a class="modal__link" href="${w.link}" target="_blank" rel="noopener noreferrer"><span class="modal__link-text"><span>作品はこちら</span><span>View Site</span></span></a>` : ''}    </header>

<div class="modal__info">
      <section class="info-card">
        <h3 class="info-card__title">Timeline <span class="info-card__value">${w.timeline}</span></h3>
        <!-- role（担当役割）が書かれている作品だけ項目を表示します -->
        ${w.role ? `<h3 class="info-card__title">Role <span class="info-card__value">${w.role}</span></h3>` : ''}
        <h3 class="info-card__title">Tools</h3>
        <ul class="info-card__chips">${items('info-card__chip', w.tools)}</ul>
        <h3 class="info-card__title">Target</h3>
        <p class="info-card__text">${w.target}</p>
      </section>

      <!-- backgrounds.length（配列の個数）が1つ以上あるときだけ Background カードを表示 -->
      ${backgrounds.length ? `
      <section class="info-card">
        <h3 class="info-card__title">Background</h3>
        <!-- 段落の配列を1つずつ <p> タグに変換して並べています -->
        ${backgrounds.map(p => `<p class="info-card__text">${p}</p>`).join('')}
      </section>` : ''}

      <!-- features（工夫した点）が1つ以上あるときだけ Features カードを表示 -->
      ${features.length ? `
      <section class="info-card info-card--features">
        <h3 class="info-card__title">Features</h3>
        <ul class="info-card__features">
          ${features.map(f => `<li class="feature"><h4 class="feature__title">${f.title}</h4><p class="feature__text">${f.text}</p></li>`).join('')}
        </ul>
      </section>` : ''}
    </div>

      <!-- galleries（ギャラリーのグループ配列）をループし、さらに中の images 配列を二重ループして画像を並べています -->
        ${galleries.map(g => `
        <section class="modal__gallery">
          <h3 class="modal__gallery-title">${g.title}</h3>
          <ul class="modal__gallery-list">
            ${g.images.map(i => `
            <li>
              <button type="button" class="zoom" data-src="${i.src}" data-alt="${i.alt}">
                <img loading="lazy" decoding="async" src="${i.src}" alt="${i.alt}">
              </button>
              ${i.caption ? `<p class="modal__gallery-caption">${i.caption}</p>` : ''}
            </li>`).join('')}
          </ul>
        </section>`).join('')}`;
  }

  /* ---------- 3. 開く・閉じる ---------- */
  // カード1枚ずつにイベントを付けるのではなく、親要素の list 全体でクリックを待ち受けています（イベント委譲）
  list.addEventListener('click', (e) => {
    // クリックされた場所（e.target）から一番近い .work-card__open ボタンを探す
    const btn = e.target.closest('.work-card__open');
    if (!btn) return;                                          // カード以外は無視

    // works配列の中から、ボタンの data-work-id と同じ id を持つ作品データを1件見つける
    const w = works.find(x => x.id === btn.dataset.workId);    // idで作品を探す
    content.innerHTML = buildModal(w);                         // 作ったHTMLをモーダルの中身にセット
    modal.showModal();                                         // 先にモーダルを表示する（<dialog>専用命令）

    // 前回別の作品をスクロールして見た位置が残らないよう、毎回いちばん上に戻す
    // 表示した直後に、modal本体とcontentの両方をいちばん上に戻す
    modal.scrollTop = 0;
    content.scrollTop = 0;
  });

  // モーダル右上の「×（.modal__close）」が押されたら閉じる
  modal.querySelector('.modal__close').addEventListener('click', () => modal.close());

  // モーダルの外側（黒い背景部分＝dialogそのもの）がクリックされたときだけ閉じる
  // ※内側（contentなど）を押したときは e.target !== modal になるので閉じない
  // 暗い背景(dialog自身)をクリックしたら閉じる
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });


  /* ---------- 4. 「‹ ›」で横にスライド ---------- */
  // TOPページなどの横スクロール用矢印ボタン。「?.」を付けることで、
  // そのボタンが存在しないページ（works.htmlなど）で読み込まれてもエラーにならないようにしています
  document.querySelector('.works__next')?.addEventListener('click', () =>
    list.scrollBy({ left: list.clientWidth, behavior: 'smooth' }));   // 右へ1画面分なめらかにスクロール
  document.querySelector('.works__prev')?.addEventListener('click', () =>
    list.scrollBy({ left: -list.clientWidth, behavior: 'smooth' }));  // 左へ1画面分なめらかにスクロール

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
    if (!zoom) return;                    // 画像ボタン以外が押されたら何もしない
    lightboxImg.src = zoom.dataset.src;   // ボタンに書いた data-src の画像を
    lightboxImg.alt = zoom.dataset.alt;   // ボタンに書いた data-alt の説明文をセット
    lightbox.showModal();                 // もう1つのdialogで、全面に表示
  });

  // 拡大表示は、どこを押しても閉じる(Escでも閉じる)
  lightbox.addEventListener('click', () => lightbox.close());

})();