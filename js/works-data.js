const works = [
  // mde2027
  {
    id: 'mde2027',
    category: 'Web',
    label: '【制作中】',
    title: 'メディアデザイン展2027 予告サイト',
    tags: ['#Figma', '#HTML / CSS', '#JavaScript', '#生成AI'],
    thumb: 'image/mde2027-thumb.webp',
    thumbAlt: 'メディアデザイン展2027予告サイトFV',
    link: 'https://rinaa-0.github.io/mde2027/',
    image: 'image/mde2027-thumb.webp',
    imageAlt: 'メディアデザイン展2027予告サイトのデザイン全体',
    timeline: '2026年11月末 〜 制作中',
    role: 'デザイン（約8割） / コーディング',
    tools: ['Figma', 'HTML / CSS', 'JavaScript', 'Claude', 'Gemini'],
    target: '情報大生',
    concept: [
      '2027年3月頃の本サイト公開に先立ち、メディアデザイン展の紹介や展示情報を届けるために制作した予告サイト。過去のWebサイトを参考に、Figmaでのデザイン、実装までを担当した。',
      '今回のテーマである「Ocean」を軸に、「深海の幻想的な光とゆらぎ」をコンセプトに設計。本公開への期待感を高める没入感と、開催情報の探しやすさの両立を目指した。'
    ],
    features: [
      {
        title: '深海の世界観を表現する配色と光の演出',
        text: '緑みを抑えた深い青をベースに、発光するようなビビッドピンクをアクセントに配置。すりガラス風の質感や、CSSのblurとアニメーションでゆらぐ光のオーブを取り入れ、奥行きのある幻想的な空気感を演出した。'
      },
      {
        title: '文章量の差を吸収するゼミ別展示カードの設計',
        text: 'ゼミごとに異なるタイトルや紹介文の長さでもレイアウトが崩れないよう、Auto Layoutを前提とした可変高さのカード構成を採用。日時や会場などのスペック情報を整理し、長文でもストレスなく読めるタイポグラフィと余白設計を徹底した。'
      }
    ],
    galleries: [
      {
        title: 'Design',
        images: [
          { src: 'image/mde2027-design.jpg', alt: 'メディアデザイン展2027予告サイトのビジュアルデザイン' }
        ]
      }
    ]
  },

  // 2026国際コラボポスター
  {
    id: 'ict-workshop-poster',
    category: 'Graphic',
    label: '学内・大学祭掲示用',
    title: '国際コラボレーション紹介ポスター',
    tags: ['#Illustrator'],
    thumb: 'image/iwdc1.jpg',
    thumbAlt: '国際コラボレーションポスター',
    image: 'image/iwdc1.jpg',
    imageAlt: '国際コラボポスター全体',
    timeline: '2026年10月（1週間）',
    tools: ['Illustrator'],
    target: '本学の学生、大学祭の来場者、海外留学に興味がある方',
    concept: ['成果を分かりやすく伝えるとともに、海外留学への関心を高めるためのポスター。全6グループ分のテンプレートと、自分のグループ（iWDC1）のデザインを担当した。'],
    features: [
      { title: 'フォーマット共通化による統一感の形成', text: 'グループごとに掲載内容は異なるものの、テキスト枠の形状やフォントを統一することで、全体の統一感を演出。' },
      { title: '多様性を表現するカラーセレクト', text: '6グループそれぞれに異なるメインカラーを設定。単体での個性を出しつつ、6枚並べて掲示された際に美しく調和する配色に。' },
      { title: '親しみやすいトーン', text: '「楽しさ」や「柔らかさ」を感じさせるグラフィック構成で、留学や国際交流に馴染みのない学生でも親しみやすいデザインを追求。' }
    ],
    galleries: [
      {
        title: 'Template',
        images: [
          { src: 'image/iwdc1-tmpl.jpg', alt: '国際コラボレーションポスターのテンプレート 1' },
          { src: 'image/iwdc2-tmpl.jpg', alt: '国際コラボレーションポスターのテンプレート 2' },
          { src: 'image/isfc1-tmpl.jpg', alt: '国際コラボレーションポスターのテンプレート 3' },
          { src: 'image/isfc2-tmpl.jpg', alt: '国際コラボレーションポスターのテンプレート 4' },
          { src: 'image/icpc-tmpl.jpg', alt: '国際コラボレーションポスターのテンプレート 5' },
          { src: 'image/ibdp-tmpl.jpg', alt: '国際コラボレーションポスターのテンプレート 6' }
        ]
      }
    ]
  },

  // 2027弘前さくらまつりポスター
  {
    id: 'hirosaki-sakura2027',
    category: 'Graphic',
    label: '令和９年度弘前さくらまつりポスターデザインコンテスト応募作品',
    title: '弘前さくらまつり2027 PRポスター',
    tags: ['#Illustrator', '#Photoshop'],
    thumb: 'image/sakuramatsuri.jpg',
    thumbAlt: '弘前さくらまつり2027のポスター',
    image: 'image/sakuramatsuri.jpg',
    imageAlt: '弘前さくらまつり2027ポスターデザイン全体',
    timeline: '2026年7月（3週間）',
    tools: ['Illustrator', 'Photoshop'],
    target: '弘前市内外の観光客・春の旅行や花見を検討している層',
    concept: [
      '「令和９年度弘前さくらまつりポスターデザインコンテスト」応募作品。毎年多くの観光客が訪れる同祭の魅力を市内外に広く発信し、市の周知と誘客促進を図ることを目的として制作した。',
      '「すっきり美しく、魅力をまっすぐに」をテーマに、華やかさの中にも上品さや軽やかさを感じるレイアウトを意識し、心地よい時間を過ごせそうな空気感を表現した。'
    ],
    features: [
      {
        title: '夜桜と昼の桜を対比させた画面構成',
        text: '下部の幻想的な夜桜の風景に対し、右上へダイヤ型に切り抜いた昼の桜やハート型の空を配置し、時間帯ごとの多彩な魅力と軽やかさを表現した。'
      },
      {
        title: '上品さと視認性を両立したタイポグラフィ',
        text: '明朝体と流麗な筆記体を組み合わせ、背景の夜空に溶け込まないよう淡いピンクの光彩を添えて華やかで上品な印象に仕上げた。'
      },
      {
        title: '余白を活かした整理された情報設計',
        text: '左上の暗い夜空のスペースを余白として活かし、会期や会場名、英語表記をすっきりと配置することで、ポスター全体の美しさと読みやすさを両立。'
      }
    ],
    galleries: []
  },

  // 色彩・デザイン演習課題
  {
    id: 'summer-bargain',
    category: 'Graphic',
    label: '色彩・デザイン演習（2年前期）課題',
    title: 'MEGA COOL BARGAIN 広告',
    tags: ['#Illustrator'],
    thumb: 'image/mega-cool-bargain.jpg',
    thumbAlt: '夏物バーゲンセール「MEGA COOL BARGAIN」の広告',
    image: 'image/mega-cool-bargain.jpg',
    imageAlt: 'MEGA COOL BARGAIN 広告デザイン全体',
    timeline: '2026年7月（1週間）',
    tools: ['Illustrator'],
    target: 'ショッピングやお得情報が好きな20〜40代前半の女性（主婦・パート・会社員）',
    concept: [
      '色彩・デザイン演習（2年前期）の課題として制作した、架空の商業施設「カラフルモール」の夏物バーゲン＆アイス市・大抽選会の広告デザイン。',
      '9つのキーワード（愛・素・優・楽・趣・品・華・格・理）から「楽（raku）」をテーマに選定し、夏のワクワク感と楽しさが伝わるビジュアルを目指した。'
    ],
    features: [
      {
        title: '「楽」をテーマにした立体文字と視線誘導',
        text: 'ぷっくりとした立体文字で楽しさを演出し、背面の淡い集中線とガーランドでタイトルへ視線が集まるよう工夫した。'
      },
      {
        title: '曲線シェイプとイラストによる親しみやすさ',
        text: '曲線図形で柔らかい印象を作りつつ、夏らしいイラストを散りばめてイベント内容が直感的に伝わるようにした。'
      },
      {
        title: '5色のテーマカラーを活かした視認性設計',
        text: '企画時の5色で明るく統一しつつ、文字の縁取りや日程に濃紺を使って全体を引き締め、情報の読みやすさを確保した。'
      }
    ],
    galleries: [
      {
        title: 'Proposal',
        images: [
          { src: 'image/proposal_mega-cool-bargain.jpg', alt: 'megacool bargainの企画書' }
        ]
      }
    ]
  },

  // ちかちゃや
  {
    id: 'chikachaya',
    category: 'Graphic',
    label: '店頭用（教室前看板・掲示用）',
    title: '学祭模擬店ポスター',
    tags: ['#Illustrator', '#Figma'],
    thumb: 'image/chikachaya.jpg',
    thumbAlt: '和と親しみやすさをイメージした学祭の模擬店ポスター',
    image: 'image/chikachaya.jpg',
    imageAlt: '学祭模擬店ポスター全体',
    timeline: '2026年10月（3日間）',
    tools: ['Illustrator', 'Figma'],
    target: '大学祭に来る学生と地域の方',
    concept: ['大学祭の模擬店を、通りがかりに目に留めてもらうためのポスター。'],
    features: [
      {
        title: '和風とポップの中間を目指した世界観',
        text: '「和風ながらもカラフル」を意識し、優しさとあたたかみのあるトーンで構成。'
      },
      {
        title: '赤系をベースにした統一感のある多色配色',
        text: '全体の軸を暖色系でまとめつつ、カラフルな色や水色の丸い和柄をバランスよく配置。賑やかさの中にもまとまりが生まれるよう調整した。'
      }
    ],
    galleries: [
      {
        title: 'Mockup',
        images: [
          { src: 'image/mock01_chikachaya.jpg', alt: 'ちかちゃやポスターのモックアップ 1' },
          { src: 'image/mock02_chikachaya.jpg', alt: 'ちかちゃやポスターのモックアップ 2' },
          { src: 'image/mock03_chikachaya.jpg', alt: 'ちかちゃやポスターのモックアップ 3' },
          { src: 'image/mock04_chikachaya.jpg', alt: 'ちかちゃやポスターのモックアップ 4' }
        ]
      }
    ]
  },

  // ポートフォリオサイト
  {
    id: 'rina-portfolio',
    category: 'Web',
    label: 'ゼミ選考用ポートフォリオサイト',
    title: 'RINA PORTFOLIO',
    tags: ['#Figma', '#HTML / CSS', '#JavaScript', '#生成AI'],
    thumb: 'image/portfolio-thumb.webp',
    thumbAlt: 'ポートフォリオサイト RINA PORTFOLIO の画面',
    link: 'https://rinaa-0.github.io/portfolio/',
    image: 'image/portfolio-thumb.webp',
    imageAlt: 'ポートフォリオサイト RINA PORTFOLIO のデザイン全体',
    timeline: '2026年11月 〜 制作中',
    role: '企画・情報設計 / デザイン / コーディング',
    tools: ['Figma', 'HTML / CSS', 'JavaScript', 'Claude', 'Gemini'],
    target: 'ゼミ選考に向けて',
    concept: [
      'ゼミ選考に向けて、自身の制作実績やデザイン・実装スキルを伝えるために制作したポートフォリオサイト。企画・設計からFigmaでのデザイン、コーディングまで一貫して担当した。',
      '今後も作品の追加や改善を重ねながら育てていく前提で設計。自分の持ち味である親しみやすさや色彩感覚を伝えるため、温かみのある配色と遊び心のあるUIを意識した。'
    ],
    features: [
      {
        title: '黄色 × 紫の配色設計',
        text: '無難な綺麗めデザインから方向転換し、アイボリーベースに黄色と紫を組み合わせた配色へ刷新。実線とずらし影で統一し、個性的で親しみやすい世界観を表現した。'
      },
      {
        title: '今後の拡張を見据えたデータ管理とUI実装',
        text: '作品追加や更新がしやすいよう、作品データを配列で一元管理しJavaScriptでカードや詳細モーダルを自動生成する仕組みを構築。カテゴリ絞り込みや画像拡大機能も実装した。'
      }
    ],
    galleries: [
      {
        title: 'Wireframe & Design',
        images: [
          { src: 'image/portfolio-wf.jpg', alt: 'ポートフォリオサイトのワイヤーフレーム' },
          { src: 'image/portfolio-design.jpg', alt: 'ポートフォリオサイトのデザイン' }
        ]
      }
    ]
  },

  // WDC2026
  {
    id: 'wdc2026',
    category: 'Web',
    label: '学内コンテスト提出作品',
    title: 'Cafe 孤白',
    tags: ['#HTML / CSS', '#Figma', '#生成AI', '#Photoshop'],
    thumb: 'image/wdc2026-thumb.webp',
    thumbAlt: 'カフェサイトのトップ画面',
    image: 'image/wdc2026-thumb.webp',
    imageAlt: 'カフェサイトのデザイン全体',
    link: 'https://www01.do-johodai.ac.jp/wdc/works/wdc2026works/2521169/',
    timeline: '2026年5月（2週間）',
    role: '企画・情報設計 / デザイン / コーディング / 画像生成',
    tools: ['Figma', 'HTML', 'CSS', 'Illustrator', 'Photoshop', 'Gemini'],
    target: '和菓子やカフェが好きで、一人で落ち着いた時間を過ごしたい人',
    concept: [
      'Webデザインコンテスト（ビギナー部門）提出作品。',
      'コロナ禍以降「おひとり様」需要が高まる一方、一人でゆったり過ごせる和カフェは少ないと感じていた。',
      'そこで「自分が理想とするおひとり様専用の和カフェ」をコンセプトに、静かな空間と和菓子の魅力を伝えるWebサイトを制作した。'
    ],
    features: [
      { title: 'トーンの統一', text: 'オフホワイトとくすみブラウンを基調に、落ち着いた世界観とコントラストを両立。' },
      { title: '生成AIで写真素材を制作', text: 'AI画像生成を活用し、理想のおひとり様空間と独自の和菓子を再現。' }
    ],
    galleries: []
  },

  // Webデザイン基礎演習
  {
    id: 'web-design-class',
    category: 'Web',
    label: 'Webデザイン基礎演習（1年前期）課題',
    title: '企業・ポートフォリオ・店舗サイト Webデザイン制作（3作品）',
    tags: ['#Figma'],
    thumb: 'image/11-TOP-PC-s2521169-thumb.webp',
    thumbAlt: '授業課題で制作した3種類の架空Webサイトデザイン',
    image: 'image/11-TOP-PC-s2521169-thumb.webp',
    imageAlt: '架空Webサイト3作品のメインビジュアル一覧',
    timeline: '2025年6~8月（それぞれ一週間）',
    tools: ['Figma'],
    target: '和菓子企業の顧客・取引先 / 制作依頼を検討するクライアント / カフェの来店客',
    concept: [
      '「コーポレート（企業）・ポートフォリオ・店舗（カフェ）という異なる3業種に合わせ、目的とターゲットに最適なトーン＆マナーと導線を設計する」ことをテーマに制作したWebデザイン3作品。',
      '情報設計（ワイヤーフレーム）からPC・スマートフォン双方のレスポンシブ設計まで一貫して取り組んだ。'
    ],
    features: [
      {
        title: '01. 和菓子会社「季彩庵」｜企業ブランディングとEC導線を両立した和モダン設計',
        text: '老舗和菓子メーカーのコーポレートサイトを想定し、PC・SP双方のワイヤーフレームから構築。縦書きのキャッチコピーや曲線の区切り、落ち着いた臙脂（えんじ）色と和柄で企業の品格を伝えつつ、商品紹介からオンラインストアへ自然につながる導線を設計した。'
      },
      {
        title: '02. 「Visual Story Lab」｜作品を主役にするミニマルなポートフォリオサイト',
        text: 'デザインや写真を手掛けるクリエイターのポートフォリオを想定。無彩色をベースにアーチ型の画像フレームと細身のタイポグラフィを組み合わせ、掲載する作品や写真が最も引き立つよう余白を広く確保し、PC・SPそれぞれの画面幅で洗練された空気感を保てるレイアウトにした。'
      },
      {
        title: '03. 「cafe DAIFUKU」｜来店前の情報探索をスムーズにするカフェサイト',
        text: 'くつろぎの空間を伝えるため、柔らかなグラデーションとベージュ基調の温かみある配色を採用。カテゴリ別のメニュー表や営業日カレンダー、アクセス情報など、来店を検討するユーザーが知りたい情報を迷わず探せる構成にまとめた。'
      }
    ],
    galleries: [
      {
        title: '01. 季彩庵（和菓子会社｜Wireframe & Design / PC・SP）',
        images: [
          { src: 'image/10-TOP-PC-s2521169.jpg', alt: '季彩庵 PC版ワイヤーフレーム' },
          { src: 'image/10-TOP-SP-s2521169.jpg', alt: '季彩庵 SP版ワイヤーフレーム' },
          { src: 'image/11-TOP-PC-s2521169.jpg', alt: '季彩庵 PC版デザイン' },
          { src: 'image/11-TOP-SP-s2521169.jpg', alt: '季彩庵 SP版デザイン' }
        ]
      },
      {
        title: '02. Visual Story Lab（ポートフォリオサイト｜Design / PC・SP）',
        images: [
          { src: 'image/12-s2521169_pc.jpg', alt: 'Visual Story Lab PC版デザイン' },
          { src: 'image/12-s2521169_sp.jpg', alt: 'Visual Story Lab SP版デザイン' }
        ]
      },
      {
        title: '03. cafe DAIFUKU（カフェサイト｜Design / PC）',
        images: [
          { src: 'image/06-s2521169.jpg', alt: 'cafe DAIFUKU PC版デザイン' }
        ]
      }
    ]
  },

];