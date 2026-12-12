# RINA PORTFOLIO

ゼミ選考・制作実績の共有を目的として制作したポートフォリオサイトです。

## 公開URL
https://rinaa-0.github.io/portfolio/

## 主な特徴・工夫した点
* **見やすい画面構成と導線設計**：トップページ（`index.html`）から作品詳細一覧（`works.html`）まで、制作実績とプロフィール・スキルがスムーズに閲覧できるよう構成しました。
* **作品データの管理とモーダル表示**：作品情報（概要・制作背景・工夫した点・ギャラリー画像）をJavaScriptの配列データ（`works-data.js`）で一元管理し、カテゴリ絞り込み（`works-filter.js`）やモーダル表示に動的に反映させています。
* **共通パーツの部品化とアニメーション**：ヘッダー・フッター（`partials/`）の共通読み込みや、ファーストビューのテキストアニメーション（`motion.js`）などを役割ごとに整理して実装しました。

## 使用技術・ツール
* **Frontend**：HTML / CSS / JavaScript
* **Design**：Figma / Adobe Illustrator / Adobe Photoshop

## ディレクトリ構成
```text
├── index.html          # トップページ
├── works.html          # 作品一覧ページ
├── css/                # 機能・パーツごとのスタイルシート
├── js/
│   ├── works-data.js   # 作品データの定義
│   ├── works.js        # 作品カード・モーダルの生成
│   ├── works-filter.js # カテゴリ絞り込み機能
│   ├── motion.js       # テキストアニメーション等の動き
│   ├── include.js      # 共通パーツの読み込み
│   └── ...
├── partials/
│   ├── header.html     # 共通ヘッダー
│   └── footer.html     # 共通フッター
└── image/              # 作品サムネイル・デザイン画像・アイコン