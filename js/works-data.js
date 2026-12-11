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
    target: '本学の学生や、メディアデザイン展の活動に関心のある方',
    concept: [
      '2027年3月頃の本サイト公開に先駆けて、「メディアデザイン展」という取り組みや普段の活動内容を知ってもらうために制作した予告サイトです。過去のサイトも参考にしつつ、Figmaでのデザインから実装まで一貫して担当しました。',
      'テーマである「Ocean」を軸に、深海の幻想的な光とゆらぎをイメージしています。本公開へのワクワク感を引き出す没入感と、イベント情報の見やすさを両立させました。'
    ],
    features: [
      {
        title: '深海の世界観をつくる配色と光の演出',
        text: '緑みを抑えた深い青をベースに、発光するようなピンクをアクセントに取り入れました。すりガラス風の質感に加え、ゆらぐ光のオーブにもピンクを少し足して華やかさを強調し、奥行きのある幻想的な雰囲気に仕上げています。'
      },
      {
        title: '海中の体験を広げる泡と動きの仕掛け',
        text: 'テーマの「Ocean」をより直感的に感じてもらうため、画面内に漂う泡やスクロールに連動するパララックスを取り入れました。さらにマウスカーソルにも泡をイメージした丸い追従エフェクトをつけ、サイト全体を回遊する楽しさを意識しています。'
      },
      {
        title: '文章量の差を吸収するゼミ別展示カードの設計',
        text: 'ゼミごとにタイトルや紹介文の長さが違ってもレイアウトが崩れないよう、Auto Layoutを前提にした高さ可変のカード構成にしました。日時や会場などの基本情報も整理し、長めの文章でもスッと読みやすい余白と文字組みを心がけています。'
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
    concept: [
      '国際コラボレーション（留学プログラム）の成果を分かりやすく伝えるとともに、見た人が海外留学に興味を持つきっかけをつくるためのポスターです。全6グループ共通のテンプレート設計と、自身のグループ（iWDC1）のポスターデザインを担当しました。'
    ],
    features: [
      {
        title: '共通フォーマットによる全体の一体感',
        text: 'グループごとに載せる写真や文章量は異なりますが、テキスト枠の形やフォントのルールを揃えることで、シリーズ全体としてまとまりが生まれるように設計しました。'
      },
      {
        title: 'グループの個性を引き立てる配色設計',
        text: '6グループそれぞれに異なるメインカラーを設定しました。1枚単体で見ても各グループのらしさが伝わりつつ、6枚すべて並べて掲示したときにも美しく調和するバランスを意識しています。'
      },
      {
        title: '誰でも気軽に目を留めやすい親しみやすさ',
        text: '「楽しさ」や「柔らかさ」が伝わるグラフィックを取り入れ、これまで留学や国際交流にあまり馴染みがなかった学生でも、構えずに見たくなる親しみやすい雰囲気を目指しました。'
      }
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
      '「令和9年度弘前さくらまつりポスターデザインコンテスト」への応募作品です。毎年多くの人が訪れるお祭りの魅力を広く届け、実際に足を運ぶきっかけをつくることを目的に制作しました。',
      '「すっきり美しく、魅力をまっすぐに」をテーマに、華やかさの中にも上品さや軽やかさを感じるレイアウトを意識し、現地で心地よい時間を過ごせそうな空気感を表現しています。'
    ],
    features: [
      {
        title: '夜桜と昼の桜を対比させた画面構成',
        text: '下部に広げた幻想的な夜桜の風景に対し、右上にはダイヤ型に切り抜いた昼の桜やハート型の空を配置しました。昼と夜で表情が変わる桜の多彩な魅力と、軽やかな雰囲気を表現しています。'
      },
      {
        title: '上品さと読みやすさを両立した文字組み',
        text: '明朝体と流麗な筆記体を組み合わせ、背景の夜空に文字が沈まないよう淡いピンクの光彩を添えました。視認性をしっかり保ちながら、華やかで上品な印象に仕上げています。'
      },
      {
        title: '夜空の余白を活かしたすっきりとした情報整理',
        text: '左上の暗い夜空のスペースを余白として活かし、会期や会場名、英語表記を無理なくすっきりと配置しました。ポスター全体の美しさを損なわずに、必要な情報がスッと目に入るバランスを心がけています。'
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
      '「色彩・デザイン演習（2年前期）」の課題として制作した、架空の商業施設「カラフルモール」の夏物バーゲン＆アイス市・大抽選会の広告デザインです。',
      '9つのキーワード（愛・素・優・楽・趣・品・華・格・理）の中から「楽（raku）」をテーマに選び、夏のワクワク感や楽しさがまっすぐ伝わるビジュアルを目指しました。'
    ],
    features: [
      {
        title: '「楽」をテーマにした立体文字と視線を集める仕掛け',
        text: 'ぷっくりとした立体的なタイトル文字で楽しさを表現し、背景の淡い集中線やガーランドによって自然とタイトルへ目が向かうように工夫しました。'
      },
      {
        title: '曲線のフォルムとイラストによる親しみやすさ',
        text: '丸みのある曲線図形で柔らかい雰囲気をつくりつつ、夏らしいイラストを散りばめることで、イベントの賑やかさや内容がパッと見て伝わるようにしています。'
      },
      {
        title: '5色のテーマカラーを活かしたメリハリのある配色',
        text: '企画時に決めた5色で全体を明るくまとめつつ、文字の縁取りや開催日程に濃紺を取り入れて画面を引き締め、カラフルな中でも情報が読みやすいバランスに整えました。'
      }
    ],
    galleries: [
      {
        title: 'Proposal',
        images: [
          { src: 'image/proposal_mega-cool-bargain.jpg', alt: 'mega cool bargainの企画書' }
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
    concept: [
      '大学祭の模擬店を、会場を歩いている人の目にパッと留めてもらうために制作した店頭用ポスターです。',
      'お祭りらしい賑やかさの中にも親しみやすさを感じてもらい、気軽に立ち寄るきっかけをつくることを目指しました。'
    ],
    features: [
      {
        title: '和風とポップの中間を目指した親しみやすい世界観',
        text: '「和風ながらもカラフル」をテーマに、伝統的な和の要素にポップな明るさを掛け合わせました。全体を通して優しさやあたたかみが伝わるトーンにまとめています。'
      },
      {
        title: '赤系をベースにした統一感のある多色配色',
        text: '全体の軸を暖色系で揃えつつ、カラフルな差し色や水色の丸い和柄をバランスよく配置しました。色数を多く使いながらも散らかった印象にならないよう、賑やかさの中にまとまりが生まれる配色に調整しています。'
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
    target: 'ゼミの先生・選考に関わる方',
    concept: [
      'ゼミ選考に向けて、これまでの制作実績やデザイン・実装の取り組みを伝えるために制作したポートフォリオサイトです。企画・情報設計からFigmaでのデザイン、コーディングまで一貫して担当しました。',
      '今後も作品を追加・更新しながら長く運用していく前提で設計しています。閲覧する人の印象に残り、気負わず楽しく作品を見てもらえるよう、温かみのある配色と遊び心のあるUIを取り入れました。'
    ],
    features: [
      {
        title: '記憶に残る「黄色 × 紫」の配色と輪郭のあるUI',
        text: '無難なシンプルデザインにとどまらず、アイボリーをベースに黄色と紫を組み合わせた配色を採用しました。実線の枠とずらし影でパーツを統一することで、視認性を保ちながら親しみやすく印象に残る画面構成にしています。'
      },
      {
        title: '今後の更新・拡張を見据えたデータ管理と実装',
        text: 'これから作品が増えてもスムーズに更新できるよう、作品データを配列で一元管理し、JavaScriptで一覧カードや詳細モーダルを自動生成する仕組みをつくりました。カテゴリ別の絞り込みや画像の拡大表示も実装し、作品を探しやすいUIを整えています。'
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
      '「Webデザインコンテスト（ビギナー部門）」への応募作品です。',
      '一人での過ごし方が定着してきた一方で、周囲を気にせずゆったりと寛げる和カフェはまだ少ないと感じていました。',
      'そこで「おひとり様で静かに過ごせる理想の和カフェ」をテーマに、穏やかな空間の心地よさと和菓子の魅力が伝わるWebサイトを制作しました。'
    ],
    features: [
      {
        title: '穏やかな空気感をつくる配色の統一',
        text: 'オフホワイトとくすみブラウンを基調にまとめることで、静かで落ち着いた和カフェの世界観と、文字や情報の読みやすさを両立させました。'
      },
      {
        title: '生成AIを活用したオリジナル写真素材の制作',
        text: '理想とする「おひとり様空間」やオリジナルの和菓子の雰囲気をリアルに表現するため、画像生成AIを活用してサイトのコンセプトに合った写真素材を用意しました。'
      }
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
    timeline: '2025年6月〜8月（各作品 約1週間）',
    tools: ['Figma'],
    target: '和菓子企業の顧客・取引先 / 制作依頼を検討するクライアント / カフェの来店客',
    concept: [
      '「コーポレート（企業）・ポートフォリオ・店舗（カフェ）という異なる3業種に合わせ、目的とターゲットに最適なトーン＆マナーと導線を設計する」ことをテーマに制作したWebデザイン3作品です。',
      '情報設計（ワイヤーフレーム）からPC・スマートフォン双方のレスポンシブ設計まで一貫して取り組みました。'
    ],
    features: [
      {
        title: '01. 和菓子会社「季彩庵」｜企業ブランディングとEC導線を両立した和モダン設計',
        text: '老舗和菓子メーカーのコーポレートサイトを想定し、PC・SP双方のワイヤーフレームから設計しました。縦書きのキャッチコピーや曲線の区切り、落ち着いた臙脂（えんじ）色と和柄で企業の品格を伝えつつ、商品紹介からオンラインストアへ自然につながる導線を整えています。'
      },
      {
        title: '02. 「Visual Story Lab」｜作品を主役にするミニマルなポートフォリオサイト',
        text: 'デザインや写真を手掛けるクリエイターのポートフォリオを想定しました。無彩色をベースにアーチ型の画像フレームと細身のタイポグラフィを組み合わせ、掲載する作品や写真が最も引き立つよう余白を広く確保し、PC・SPそれぞれの画面幅で洗練された空気感を保てるレイアウトにしています。'
      },
      {
        title: '03. 「cafe DAIFUKU」｜来店前の情報探索をスムーズにするカフェサイト',
        text: 'くつろぎの空間を伝えるため、柔らかなグラデーションとベージュ基調の温かみある配色を取り入れました。カテゴリ別のメニュー表や営業日カレンダー、アクセス情報など、来店を検討する人が知りたい情報を迷わず探せる構成にまとめています。'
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