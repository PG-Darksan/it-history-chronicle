/* ==========================================================================
   COMPUTING CHRONICLE — 歴史データベース (1837–2026)
   IT・プログラミング技術＆製品誕生史アーカイブ
   ========================================================================== */

window.COMPUTING_DATA = {
  eras: [
    { id: "all", label: "すべての時代", range: "1837–2026" },
    { id: "dawn", label: "計算理論と黎明", range: "1837–1949" },
    { id: "mainframe", label: "トランジスタと言語", range: "1950–1969" },
    { id: "micro", label: "マイコンとPC・GUI", range: "1970–1984" },
    { id: "web", label: "ネットとWeb・OSS", range: "1985–1999" },
    { id: "cloud", label: "モバイルとクラウド", range: "2000–2011" },
    { id: "modern", label: "深層学習とコンテナ", range: "2012–2019" },
    { id: "genai", label: "生成AIとエージェント", range: "2020–2026" }
  ],

  categories: [
    { id: "all", label: "すべて" },
    { id: "hardware", label: "ハードウェア" },
    { id: "os", label: "OS・インフラ" },
    { id: "lang", label: "プログラミング言語" },
    { id: "web", label: "ネットワーク・Web" },
    { id: "product", label: "製品・UI" },
    { id: "ai", label: "AI・データ" }
  ],

  milestones: [
    // --- 1837-1949: 計算理論と黎明 ---
    {
      id: "analytical-engine",
      year: "1837–1843",
      era: "dawn",
      category: "hardware",
      title: "解析機関と世界初のアルゴリズム",
      enTitle: "Analytical Engine & Ada Lovelace's Note G",
      creators: "チャールズ・バベッジ / エイダ・ラブレス",
      summary: "演算装置・記憶装置・パンチカード入力を備えた汎用機械式コンピュータの設計図と、ベルヌーイ数を計算する初のプログラム。",
      background: "19世紀の航海表や対数表は手計算で作られ誤植が絶えなかった。バベッジは歯車で自動計算する『階差機関』から一歩進み、任意の計算手順を差し替えられる汎用計算機を構想した。",
      breakthrough: "ジャカード織機のパンチカードを計算命令に応用し、条件分岐やループの概念を導入。エイダ・ラブレスは解説書の『注釈G』で機械が数値だけでなく記号や音楽も扱える可能性を見抜いた。",
      impact: "当時の加工精度では完成しなかったが、CPU（ミル）・メモリ（ストア）・入出力という構造は100年後の電子計算機そのものだった。",
      codeOrSpec: "Mill (ALU) + Store (1,000 × 50桁) + Operation/Variable Punch Cards",
      relatedIds: ["turing-machine", "eniac"]
    },
    {
      id: "turing-machine",
      year: "1936",
      era: "dawn",
      category: "lang",
      title: "チューリングマシンと計算可能性",
      enTitle: "On Computable Numbers (Turing Machine)",
      creators: "アラン・チューリング",
      summary: "「計算とは何か」を数学的に定義し、あらゆる計算手順を単一の機械で実行できる『万能機械』の理論的基礎を築いた。",
      background: "数学者ヒルベルトが提起した「あらゆる数学命題の真偽を機械的に判定できるか（決定問題）」に答えるため、抽象的な計算モデルが必要とされた。",
      breakthrough: "無限長のテープと状態遷移表だけであらゆるアルゴリズムを表現できることを証明。同時に『停止性問題』の解決不能性を示し、コンピュータの理論的限界も明らかにした。",
      impact: "『チューリング完全』は現代でもプログラミング言語の表現力を測る基準となり、プログラム内蔵方式の理論的裏付けとなった。",
      codeOrSpec: "δ(現在の状態, テープ記号) → (次の状態, 書込記号, L/R移動)",
      relatedIds: ["analytical-engine", "eniac"]
    },
    {
      id: "eniac",
      year: "1945",
      era: "dawn",
      category: "hardware",
      title: "ENIACとプログラム内蔵方式",
      enTitle: "ENIAC & EDVAC Report (Von Neumann Architecture)",
      creators: "J・P・エッカート / J・W・モークリー / ジョン・フォン・ノイマン",
      summary: "約18,000本の真空管で毎秒5,000回の加算を実現した電子計算機ENIACと、命令をメモリに格納するノイマン型アーキテクチャの誕生。",
      background: "弾道計算には熟練者が数日を要した。機械式リレーより桁違いに速い真空管を用いた全電子式計算機がペンシルベニア大学で極秘開発された。",
      breakthrough: "ENIACは配線ケーブルの繋ぎ替えでプログラムを組む必要があったが、後継機EDVACの設計報告書で「命令とデータを同じメモリに置く」方式が定式化された。",
      impact: "メモリから命令を読み出して実行するノイマン型設計は、PCからスマートフォンに至る現代のほぼすべてのコンピュータの基本骨格となった。",
      codeOrSpec: "真空管 17,468本 / 重量 約27トン / 消費電力 約150kW",
      relatedIds: ["transistor", "fortran"]
    },
    {
      id: "transistor",
      year: "1947",
      era: "dawn",
      category: "hardware",
      title: "トランジスタの発明",
      enTitle: "Point-Contact Transistor at Bell Labs",
      creators: "ジョン・バーディーン / ウォルター・ブラッテン / ウィリアム・ショックレー",
      summary: "壊れやすく発熱の大きい真空管を置き換えた半導体スイッチ素子。すべての電子機器の小型化・高速化の原点。",
      background: "電話網の長距離増幅や大型計算機で使われていた真空管は、数時間おきに焼き切れ、巨大な冷却設備と電力を必要としていた。",
      breakthrough: "ベル研究所でゲルマニウム結晶に金箔電極を接触させ、微小電流で大きな電流を制御する増幅・スイッチング作用を実証。",
      impact: "のちにシリコン集積回路（IC）へ発展し、1チップに数百億個のトランジスタを載せる現代のCPU・GPU社会を可能にした。",
      codeOrSpec: "真空管(数cm・数W) → トランジスタ(現代は数nm・nW級)",
      relatedIds: ["eniac", "integrated-circuit", "intel-4004"]
    },
    {
      id: "shannon-info",
      year: "1948",
      era: "dawn",
      category: "web",
      title: "情報理論と「ビット（bit）」の確立",
      enTitle: "A Mathematical Theory of Communication",
      creators: "クロード・シャノン",
      summary: "情報の最小単位「ビット」、エントロピー、誤り訂正・データ圧縮の理論的上限を単一の論文で打ち立てた。",
      background: "電話や電信の信号はノイズで劣化する。どれだけの情報をノイズのある回線で正確に送れるか、統一的な数学理論が存在しなかった。",
      breakthrough: "通信内容の意味を切り離し「0と1の選択」として定量化。通信路容量の上限（シャノン限界）と、ノイズがあっても誤りなく伝送できる符号化の可能性を証明した。",
      impact: "ZIP圧縮、JPEG/MP3、Wi-Fi・5Gの誤り訂正、さらにはAIのクロスエントロピー損失関数まで、現代ITの数学的土台を支えている。",
      codeOrSpec: "H(X) = -Σ p(x) log₂ p(x)  [単位: bit]",
      relatedIds: ["arpanet", "tcp-ip"]
    },

    // --- 1950-1969: トランジスタと言語 ---
    {
      id: "fortran",
      year: "1957",
      era: "mainframe",
      category: "lang",
      title: "Fortran — 世界初の実用高級プログラミング言語",
      enTitle: "FORTRAN (Formula Translation)",
      creators: "ジョン・バッカス（IBM）",
      summary: "機械語・アセンブリに代わり、数式に近い記述から高効率な機械語を自動生成するコンパイラを実用化。",
      background: "当時、プログラム開発費の大半は機種ごとのアセンブリ記述とデバッグに費やされていたが、「コンパイラが生成するコードは人間の手書きより遅い」と懐疑視されていた。",
      breakthrough: "バッカス率いるIBMチームは最適化コンパイラを徹底追求し、手書きアセンブリに匹敵する実行速度を実現。ハードウェア詳細からプログラマを解放した。",
      impact: "『ソフトウェアを書く』という現代のプログラミングスタイルを確立し、気象予測やスパコンの数値計算では今なお現役で使われ続けている。",
      codeOrSpec: "      DO 10 I = 1, 100\n      SUM = SUM + A(I)\n10    CONTINUE",
      relatedIds: ["lisp", "c-lang"]
    },
    {
      id: "lisp",
      year: "1958",
      era: "mainframe",
      category: "lang",
      title: "Lisp — 関数型・ガベージコレクション・AIの母",
      enTitle: "LISP (List Processing)",
      creators: "ジョン・マッカーシー（MIT）",
      summary: "コードとデータを同じS式で表現し、再帰、高階関数、ガベージコレクションを世界に先駆けて導入した言語。",
      background: "初期の人工知能研究では数値計算ではなく、論理式や自然言語などの「記号処理」を柔軟に扱う言語が求められていた。",
      breakthrough: "ラムダ計算を着想源に、わずか数個のプリミティブ（car, cdr, cons等）から言語自身のインタプリタを記述できる美しさを実現。自動メモリ回収（GC）も発明した。",
      impact: "JavaやPython、JavaScriptに至るガベージコレクション、ラムダ式、REPL、マクロなどの概念の源流となった。",
      codeOrSpec: "(defun fact (n)\n  (if (<= n 1) 1 (* n (fact (- n 1)))))",
      relatedIds: ["fortran", "python", "javascript"]
    },
    {
      id: "integrated-circuit",
      year: "1958–1959",
      era: "mainframe",
      category: "hardware",
      title: "集積回路（IC）とプレーナー製法",
      enTitle: "Integrated Circuit & Planar Process",
      creators: "ジャック・キルビー / ロバート・ノイス",
      summary: "複数のトランジスタ・抵抗・コンデンサを1枚の半導体チップ上に焼き込み、電子回路の大量生産を可能にした。",
      background: "回路が複雑化するほど数万箇所の手作業ハンダ付けが限界に達する『数の専制（Tyranny of Numbers）』が立ちはだかっていた。",
      breakthrough: "キルビーが単一半導体での動作を実証し、フェアチャイルドのノイスがシリコン酸化膜上の写真製版（プレーナー法）で配線一体型ICを量産可能にした。",
      impact: "アポロ誘導コンピュータに採用されて信頼性を証明し、のちに『ムーアの法則』と呼ばれる指数関数的進化の引き金となった。",
      codeOrSpec: "1965年 ムーアの法則：集積度は約18〜24ヶ月で2倍へ",
      relatedIds: ["transistor", "intel-4004"]
    },
    {
      id: "ibm-360",
      year: "1964",
      era: "mainframe",
      category: "hardware",
      title: "IBM System/360 — アーキテクチャ互換性の発明",
      enTitle: "IBM System/360",
      creators: "フレッド・ブルックス / ジーン・アムダール（IBM）",
      summary: "小型機から大型機まで同一の命令セット（ISA）と8ビットバイトを採用し、ソフトウェア資産の継続性を確立。",
      background: "それまでのコンピュータは機種を買い替えるたびにOSも業務ソフトもすべて一から書き直す必要があった。",
      breakthrough: "ハードウェア実装と「アーキテクチャ（命令仕様）」を分離し、マイクロプログラム方式で全ラインアップの上位互換性を実現。1バイト＝8ビットを事実上の標準にした。",
      impact: "このプロジェクトの苦闘から名著『人月の神話』が生まれ、ソフトウェア工学という学問分野が確立されるきっかけにもなった。",
      codeOrSpec: "1 Byte = 8 bits / 互換ISAによるソフトウェア資産保護",
      relatedIds: ["unix", "intel-4004"]
    },
    {
      id: "mother-of-all-demos",
      year: "1968",
      era: "mainframe",
      category: "product",
      title: "すべてのデモの母（マウス・ハイパーテキスト・ビデオ会議）",
      enTitle: "The Mother of All Demos (NLS)",
      creators: "ダグラス・エンゲルバート（SRI）",
      summary: "コンピュータがパンチカード処理機だった時代に、マウス・ウィンドウ・共同編集・ハイパーリンク・テレビ会議を90分で実演。",
      background: "コンピュータは「計算を自動化する巨大な箱」と見なされていたが、エンゲルバートは「人間の知性を拡張する道具」にすべきだと信じていた。",
      breakthrough: "木製ケースのマウス、画面分割、リンクによる文書ジャンプ、遠隔地の同僚との同時編集をライブ接続で披露し、聴衆からスタンディングオベーションを受けた。",
      impact: "このデモの衝撃を受けた若手研究者たちがXerox PARCに集結し、Alto、Macintosh、WWWへと繋がる現代UIの設計図が描かれた。",
      codeOrSpec: "NLS (oN-Line System): Mouse + Hypertext + Real-time Collab",
      relatedIds: ["xerox-alto", "www"]
    },
    {
      id: "arpanet",
      year: "1969",
      era: "mainframe",
      category: "web",
      title: "ARPANET開通 — パケット交換網の誕生",
      enTitle: "ARPANET First Host-to-Host Message",
      creators: "ARPA / UCLA / SRI / BBN",
      summary: "UCLAとスタンフォード研究所の間で世界初のパケット通信に成功。インターネットの直接の祖先。",
      background: "高価な研究用大型コンピュータを各地の大学で共有したかったが、従来の電話回線（回線交換）は1対1で占有するため計算機通信には非効率だった。",
      breakthrough: "データを小さな塊（パケット）に分割して共有回線に流し、ルータ（IMP）で動的に経路選択するパケット交換を実装。最初の送信文字は「LOGIN」の途中で落ちた「LO」だった。",
      impact: "複数ネットワークを相互接続するTCP/IPの開発を促し、地球規模のインターネット基盤へと成長した。",
      codeOrSpec: "1969-10-29 22:30 UCLA → SRI: 送信「L」「O」→ クラッシュ後「LOGIN」成功",
      relatedIds: ["shannon-info", "tcp-ip", "www"]
    },
    {
      id: "unix",
      year: "1969",
      era: "mainframe",
      category: "os",
      title: "UNIX誕生 — シンプルさとパイプの哲学",
      enTitle: "UNIX Operating System at Bell Labs",
      creators: "ケン・トンプソン / デニス・リッチー",
      summary: "巨大なMultics計画から撤退した研究者が、余ったミニコンPDP-7の上で「小さく組み合わせて使う」OSを創造。",
      background: "MIT・GE・ベル研の共同OS計画『Multics』が肥大化して遅延し、ベル研が撤退。トンプソンは自作ゲーム『Space Travel』を動かす環境を失った。",
      breakthrough: "「1つのプログラムに1つの仕事をうまくやらせる」「すべてはファイル」「パイプ(|)でテキストストリームを繋ぐ」という明快な設計哲学を確立。",
      impact: "Linux、macOS、Android、iOS、クラウドサーバに至るまで、現代のほぼすべてのOSがUNIXの設計思想を受け継いでいる。",
      codeOrSpec: "cat access.log | grep \"404\" | sort | uniq -c | sort -nr",
      relatedIds: ["c-lang", "linux", "macos-macintosh"]
    },

    // --- 1970-1984: マイコンとPC・GUI ---
    {
      id: "rdb-sql",
      year: "1970",
      era: "micro",
      category: "ai",
      title: "関係データベース理論とSQLの誕生",
      enTitle: "Relational Model (E.F. Codd) & System R / SQL",
      creators: "エドガー・F・コッド / IBM System Rチーム",
      summary: "データを数学的な「表（リレーション）」として扱い、物理格納構造とアプリを切り離すRDBの原点。",
      background: "当時のデータベースは階層型・ネットワーク型で、データの保存場所やポインタ構造が変わるたびにアプリケーションを書き換える必要があった。",
      breakthrough: "コッドが集合論に基づく関係モデルと正規化を提唱。IBMのSystem Rで宣言的問い合わせ言語SEQUEL（のちのSQL）が開発され、OracleやPostgreSQLへ波及した。",
      impact: "銀行決済からEC、SNSの基盤まで、データ整合性（ACID特性）を守る現代情報システムの背骨となっている。",
      codeOrSpec: "SELECT era, COUNT(*) FROM milestones GROUP BY era;",
      relatedIds: ["ibm-360", "aws-cloud"]
    },
    {
      id: "intel-4004",
      year: "1971",
      era: "micro",
      category: "hardware",
      title: "Intel 4004 — 世界初の商用マイクロプロセッサ",
      enTitle: "Intel 4004 (Busicom Calculator Project)",
      creators: "嶋正利 / フェデリコ・ファジン / テッド・ホフ",
      summary: "日本の電卓メーカー・ビジコン社の依頼から誕生した、CPU全機能を1チップに収めた4ビットプロセッサ。",
      background: "ビジコン社は新型卓上電卓向けに12種類の専用ICをIntelに発注。開発リソースが不足していたIntelは、ソフトウェアで機能を変える汎用チップ化を提案した。",
      breakthrough: "嶋正利とファジンが2,300個のトランジスタをシリコンゲートMOS技術で単一チップに集積。専用ハードを「プログラム可能な汎用CPU」へ置き換えた。",
      impact: "部屋いっぱいのサイズだったコンピュータが机の上、そしてポケットの中に入る『パーソナルコンピュータ時代』の幕を開けた。",
      codeOrSpec: "4-bit CPU / 740kHz / 2,300 transistors / 10µm process",
      relatedIds: ["integrated-circuit", "apple-ii", "iphone"]
    },
    {
      id: "c-lang",
      year: "1972",
      era: "micro",
      category: "lang",
      title: "C言語 — OSを移植可能にしたシステム記述言語",
      enTitle: "C Programming Language",
      creators: "デニス・リッチー（ベル研究所）",
      summary: "ハードウェアに近い高速性と、異なるCPUへ移植できる抽象性を両立し、UNIXを書き直した歴史的言語。",
      background: "初期のUNIXはPDP-7のアセンブリ言語で書かれており、新しい機種へ移行するたびにOS全体を書き直す膨大な労力が必要だった。",
      breakthrough: "型システム・構造体・ポインタを備えたC言語を設計し、1973年にUNIXカーネルの大部分をCで再記述。OSが特定ハードウェアから独立した。",
      impact: "C++、Java、C#、JavaScript、Go、Rustの構文の祖先となり、LinuxカーネルやPython処理系など現代インフラの根底で動き続けている。",
      codeOrSpec: "#include <stdio.h>\nint main(void) {\n  printf(\"hello, world\\n\");\n  return 0;\n}",
      relatedIds: ["unix", "linux", "rust"]
    },
    {
      id: "xerox-alto",
      year: "1973",
      era: "micro",
      category: "product",
      title: "Xerox Alto & Ethernet — 現代PCとLANの原型",
      enTitle: "Xerox Alto, Smalltalk & Ethernet at PARC",
      creators: "チャック・サッカー / アラン・ケイ / ボブ・メトカーフ",
      summary: "ビットマップ画面・マウス・ウィンドウGUI・オブジェクト指向（Smalltalk）・イーサネットを1台に統合した伝説の試作機。",
      background: "ゼロックス社は「将来のペーパーレスオフィス」を研究するため、優秀な研究者を集めてパロアルト研究所（PARC）を設立した。",
      breakthrough: "文字だけの黒い画面を捨て、1ピクセル単位で描画できるビットマップ画面とマウス操作、オフィス内を同軸ケーブルで結ぶEthernet、レーザープリンタを同時に生み出した。",
      impact: "市販製品としては高価すぎて普及しなかったが、1979年にPARCを見学したスティーブ・ジョブズらが衝撃を受け、MacintoshとWindowsの誕生へ直結した。",
      codeOrSpec: "606×808縦型ビットマップCRT / 3ボタンマウス / 2.94Mbps Ethernet",
      relatedIds: ["mother-of-all-demos", "macos-macintosh", "windows95"]
    },
    {
      id: "tcp-ip",
      year: "1974–1983",
      era: "micro",
      category: "web",
      title: "TCP/IP — 異なるネットワークを結ぶ共通言語",
      enTitle: "TCP/IP Protocol Suite (Flag Day 1983)",
      creators: "ヴィント・サーフ / ボブ・カーン",
      summary: "有線・無線・衛星など仕組みの異なるネットワーク同士を自律的に繋ぐ、インターネットの標準通信規約。",
      background: "ARPANETのほかに無線パケット網や衛星通信網が乱立し、それぞれ通信仕様が異なるため相互接続できなかった。",
      breakthrough: "経路制御を担う『IP』と、パケット欠損の再送・順序保証を担う『TCP』を階層分離。中央管理者がいなくてもネットワーク同士が繋がる設計を実現し、1983年1月1日にARPANET全体が移行した。",
      impact: "地球上のあらゆる端末にIPアドレスを割り当てて通信できる『ネットワークのネットワーク＝インターネット』が完成した。",
      codeOrSpec: "Application(HTTP) → Transport(TCP) → Internet(IP) → Link(Ethernet/Wi-Fi)",
      relatedIds: ["arpanet", "www", "google-search"]
    },
    {
      id: "apple-ii",
      year: "1977",
      era: "micro",
      category: "product",
      title: "Apple IIとVisiCalc — 家電としてのPCとキラーアプリ",
      enTitle: "Apple II & VisiCalc Spreadsheet",
      creators: "スティーブ・ウォズニアック / スティーブ・ジョブズ / ダン・ブリックリン",
      summary: "ハンダ付けキットだったマイコンを完成品の個人向け製品へ昇華させ、表計算ソフトVisiCalcがビジネス需要を爆発させた。",
      background: "Altair 8800などの初期マイコンは基板を自作しトグルスイッチで入力するマニア向け工作キットだった。",
      breakthrough: "ウォズニアックが最少部品でカラー表示・音声・拡張スロットを実現し、ジョブズが洗練された樹脂筐体で製品化。1979年登場の『VisiCalc』が経理作業を数日から数分に短縮し、ソフトを買うためにPCを買う流れを生んだ。",
      impact: "PCがホビーからビジネスツールへ飛躍し、のちのIBM PCやExcelの原型を形作った。",
      codeOrSpec: "MOS 6502 (1MHz) / RAM 4KB–48KB / Integer BASIC内蔵",
      relatedIds: ["intel-4004", "macos-macintosh"]
    },
    {
      id: "gnu-oss",
      year: "1983",
      era: "micro",
      category: "os",
      title: "GNUプロジェクトとフリーソフトウェア運動",
      enTitle: "GNU Manifesto & Copyleft (GPL)",
      creators: "リチャード・ストールマン",
      summary: "ソースコードを自由に読み・改変し・共有できる権利を法的に守る『コピーレフト（GPL）』とGCCなどのツール群を確立。",
      background: "1980年代に入りソフトウェアの商用クローズド化が進行。MITのプリンタドライバの紙詰まりを直そうとしてもソースコードが開示されず修正できなかった体験が発端となった。",
      breakthrough: "UNIX互換の自由なOS一式（GNU）の開発を宣言し、著作権を逆手に取って派生物も自由のまま保つGPLライセンスを考案。コンパイラGCCやエディタEmacsを開発した。",
      impact: "のちにLinuxカーネルと合流してGNU/Linuxとなり、現代のWeb・クラウド・AIを支えるオープンソースエコシステムの倫理的・法的礎となった。",
      codeOrSpec: "4つの自由: 実行 / 調査・改変 / 再配布 / 改良版の公開",
      relatedIds: ["unix", "linux", "github"]
    },
    {
      id: "macos-macintosh",
      year: "1984",
      era: "micro",
      category: "product",
      title: "Macintosh 128K — デスクトップGUIの大衆化",
      enTitle: "Apple Macintosh 128K",
      creators: "スティーブ・ジョブズ / ジェフ・ラスキン / ビル・アトキンソン / スーザン・ケア",
      summary: "コマンド暗記を不要にし、デスクトップ・アイコン・ゴミ箱・メニューバーによる直感的な操作体験を一般家庭へ届けた。",
      background: "当時のPC操作は黒い画面にコマンドを打ち込むCUIが当たり前であり、専門知識のない人々には高い壁があった。",
      breakthrough: "Xerox PARCのGUIを徹底的に磨き上げ、ウィンドウの重なり描画（QuickDraw）、親しみやすいピクセルアイコン、1ボタンマウスによる一貫したUIガイドラインを確立した。",
      impact: "DTP（デスクトップ出版）革命を起こし、Windowsを含む現代のすべてのGUI操作体系の標準語彙（コピー＆ペースト、ドラッグ＆ドロップ）を定着させた。",
      codeOrSpec: "Motorola 68000 (8MHz) / RAM 128KB / 512×342 モノクロCRT",
      relatedIds: ["xerox-alto", "windows95", "iphone"]
    },

    // --- 1985-1999: ネットとWeb・OSS ---
    {
      id: "www",
      year: "1989–1991",
      era: "web",
      category: "web",
      title: "World Wide Web — URL・HTTP・HTMLの発明",
      enTitle: "World Wide Web at CERN",
      creators: "ティム・バーナーズ＝リー",
      summary: "世界中の文書をハイパーリンクで結ぶ分散情報空間を設計し、特許を取らず無償公開したことで人類の情報革命を起こした。",
      background: "欧州原子核研究機構（CERN）には数千人の研究者が入れ替わり、異なるOSや端末に情報が散逸していた。必要な資料を探すだけで膨大な時間が失われていた。",
      breakthrough: "『URL（住所）』『HTTP（通信手順）』『HTML（文書形式）』の3要素をシンプルに統合し、NeXTcube上で世界初のWebサーバとブラウザを開発。1993年にCERNが技術をパブリックドメイン化した。",
      impact: "検索、EC、SNS、クラウドアプリなど、現代社会のあらゆるサービスが動作する最大級のプラットフォームとなった。",
      codeOrSpec: "GET /index.html HTTP/1.0\n→ <h1>World Wide Web</h1><a href=\"...\">",
      relatedIds: ["tcp-ip", "javascript", "google-search"]
    },
    {
      id: "python",
      year: "1991",
      era: "web",
      category: "lang",
      title: "Python — 「読みやすさ」を最優先した万能言語",
      enTitle: "Python Programming Language",
      creators: "グイド・ヴァンロッサム",
      summary: "クリスマス休暇の趣味プロジェクトから生まれ、明快なインデント構文と豊富なライブラリでWebからAI開発の共通語へ。",
      background: "シェルスクリプトでは大規模な処理が書きにくく、C言語ではちょっとした自動化にコード量が多すぎた。両者の間を埋める簡潔な言語が求められていた。",
      breakthrough: "波括弧の代わりにインデントでブロック構造を表す設計と『Zen of Python（単純は複雑に勝る）』の哲学を採用。C拡張を呼び出しやすい構造にしたことで数値計算ライブラリ群が花開いた。",
      impact: "Web開発、データ分析、機械学習・生成AI（PyTorch / TensorFlow）の事実上の標準言語となり、世界中の初学者と研究者に愛用されている。",
      codeOrSpec: "squares = [x * x for x in range(10) if x % 2 == 0]",
      relatedIds: ["c-lang", "alexnet", "transformer"]
    },
    {
      id: "linux",
      year: "1991",
      era: "web",
      category: "os",
      title: "Linux — 大学生の趣味投稿から始まった世界のOS基盤",
      enTitle: "Linux Kernel 0.01",
      creators: "リーナス・トーバルズ & 世界中のコントリビュータ",
      summary: "「プロ向けの大それたものではない」というニュースグループ投稿から始まり、インターネット越しの協働で世界を動かすOSへ成長。",
      background: "ヘルシンキ大学の学生だったリーナスは、386 PC上で教育用OS『MINIX』を使っていたが、機能制限と改変の制約に不満を持ち、端末エミュレータから自作OSへ発展させた。",
      breakthrough: "ソースコードをGPLライセンスで公開し、世界中の開発者からパッチを受け入れる『バザール型開発』を実践。GNUツール群と結びつき、商用UNIXに匹敵する無料OSが完成した。",
      impact: "世界のクラウドサーバ、スーパーコンピュータ上位500台の100%、そしてAndroidスマートフォンの心臓部として現代ITを支えている。",
      codeOrSpec: "From: torvalds@klaava.Helsinki.FI (1991-08-25)\n\"I'm doing a (free) operating system (just a hobby...)\"",
      relatedIds: ["unix", "gnu-oss", "git", "docker"]
    },
    {
      id: "java",
      year: "1995",
      era: "web",
      category: "lang",
      title: "Java — 「一度書けば、どこでも動く」仮想マシン革命",
      enTitle: "Java & JVM (Write Once, Run Anywhere)",
      creators: "ジェームズ・ゴスリン（Sun Microsystems）",
      summary: "もともとは家電向け言語『Oak』として開発されたが、Web時代の到来とともにJVMによるOS非依存と堅牢性で企業システムを席巻。",
      background: "C/C++のポインタ操作によるメモリ破壊バグと、Windows/UNIX/Macごとに再コンパイルが必要な移植コストが企業開発の大きな悩みだった。",
      breakthrough: "中間バイトコードを実行する仮想マシン（JVM）と自動ガベージコレクションを導入。C風の馴染みやすい構文と厳格なオブジェクト指向で大規模チーム開発に適合した。",
      impact: "銀行・基幹システム、Webバックエンド、さらにAndroidアプリ開発の基盤となり、エンタープライズ開発の標準を築いた。",
      codeOrSpec: "Source(.java) → javac → Bytecode(.class) → JVM (Win/Mac/Linux)",
      relatedIds: ["c-lang", "android"]
    },
    {
      id: "javascript",
      year: "1995",
      era: "web",
      category: "lang",
      title: "JavaScript — 10日間で生まれたWebの共通実行環境",
      enTitle: "JavaScript (Mocha → LiveScript → JavaScript)",
      creators: "ブレンダン・アイク（Netscape）",
      summary: "静的な文書ビューアだったWebブラウザに命を吹き込み、今やフロントエンドからサーバ・デスクトップまで動く世界最多利用言語へ。",
      background: "Netscape社はWebページ上で入力チェックやアニメーションを動かす軽量スクリプト言語を急ぎ必要としており、リリース締切までわずか10日しかなかった。",
      breakthrough: "Schemeの第一級関数とSelfのプロトタイプ継承を、Java風の親しみやすい構文に融合。のちにV8エンジンのJIT高速化とNode.jsの登場で汎用言語へと大化けした。",
      impact: "あらゆるデバイスのブラウザでインストール不要で動く唯一の標準言語として、現代のインタラクティブWebアプリを支えている。",
      codeOrSpec: "document.querySelector('#btn').addEventListener('click', () => ...);",
      relatedIds: ["www", "nodejs", "react", "typescript"]
    },
    {
      id: "windows95",
      year: "1995",
      era: "web",
      category: "product",
      title: "Windows 95 — 家庭とオフィスへPCとネットを普及させたOS",
      enTitle: "Microsoft Windows 95",
      creators: "マイクロソフト開発チーム",
      summary: "スタートボタン・タスクバー・プラグ＆プレイ・TCP/IP標準対応を備え、一般消費者がパソコンとインターネットを手にする決定打となった。",
      background: "従来のDOS＋Windows 3.1は設定が煩雑で、周辺機器を増設するだけでIRQ競合の解決に専門知識が必要だった。",
      breakthrough: "32ビットアーキテクチャと分かりやすいタスクバーUI、自動デバイス認識を統合。さらにInternet Explorerとネットワーク機能を押し出し、インターネット接続を一般家庭の日常へ変えた。",
      impact: "発売日に深夜行列ができる社会現象を起こし、PCが「一家に一台」の情報家電となる時代を本格始動させた。",
      codeOrSpec: "Start Menu + Taskbar + Plug & Play + Win32 API",
      relatedIds: ["macos-macintosh", "www"]
    },
    {
      id: "google-search",
      year: "1998",
      era: "web",
      category: "web",
      title: "GoogleとPageRank — Webの海を整理するアルゴリズム",
      enTitle: "Google Search & PageRank",
      creators: "ラリー・ペイジ / セルゲイ・ブリン",
      summary: "人手によるディレクトリ分類が限界を迎えたWebで、リンク構造を「学術論文の引用」と見なす発想により検索精度を劇的に変革。",
      background: "1990年代後半、Webページが急増する中でキーワード出現回数だけに頼る検索エンジンはスパムだらけになり、欲しい情報に辿り着けなくなっていた。",
      breakthrough: "スタンフォード大学の博士研究『BackRub』から、質の高いページから多くリンクされるページを重要と評価する『PageRank』を考案。安価なPCを大量並列接続する分散インフラで高速検索を実現した。",
      impact: "情報の探し方を根本から変えただけでなく、のちにMapReduce・GFSなどの論文公開を通じてビッグデータ・クラウド技術全体の進化を牽引した。",
      codeOrSpec: "PR(A) = (1-d) + d · Σ (PR(Ti) / C(Ti))",
      relatedIds: ["www", "aws-cloud", "transformer"]
    },

    // --- 2000-2011: モバイルとクラウド ---
    {
      id: "agile-manifesto",
      year: "2001",
      era: "cloud",
      category: "product",
      title: "アジャイルソフトウェア開発宣言",
      enTitle: "Manifesto for Agile Software Development",
      creators: "ケント・ベック、マーチン・ファウラーら17名",
      summary: "完璧な事前設計（ウォーターフォール）の限界を乗り越え、短い反復とユーザーとの対話で製品を進化させる開発文化を確立。",
      background: "数年間かけて仕様書通りに作ったシステムが、完成時には市場の変化で陳腐化してしまう失敗プロジェクトが相次いでいた。",
      breakthrough: "ユタ州スノーバードに集まった17人の実践者が「プロセスより個人と対話」「包括的文書より動くソフトウェア」「計画に従うことより変化への対応」を4つの価値として言語化した。",
      impact: "スクラム、XP、CI/CD、DevOpsへと発展し、現代のSaaSやWebプロダクトが1日に何度も改善リリースを行う土台となった。",
      codeOrSpec: "Plan → Build → Ship → Learn（短いイテレーションの反復）",
      relatedIds: ["git", "github", "docker"]
    },
    {
      id: "git",
      year: "2005",
      era: "cloud",
      category: "os",
      title: "Git — 2週間で書かれた分散型バージョン管理",
      enTitle: "Git Distributed Version Control",
      creators: "リーナス・トーバルズ",
      summary: "Linux開発ツールのライセンス問題から急遽開発され、暗号ハッシュによる高速・安全なブランチ運用でソフトウェア開発の標準となった。",
      background: "Linuxカーネル開発で使っていた商用ツールBitKeeperの無償利用が突然打ち切られ、数千人の開発者が同時に協調できる高速な代替ツールが不可欠となった。",
      breakthrough: "中央サーバに依存せず全員が全履歴を持つ分散型設計と、ファイル内容をSHA-1ハッシュで管理するスナップショット構造を採用。ブランチ作成とマージをミリ秒単位で可能にした。",
      impact: "GitHubと組み合わさることで『Pull Request』によるレビュー文化を生み、個人開発から巨大OSSまで世界のコード管理を統一した。",
      codeOrSpec: "git checkout -b feature/history && git commit -m \"feat: add era\"",
      relatedIds: ["linux", "github", "agile-manifesto"]
    },
    {
      id: "aws-cloud",
      year: "2006",
      era: "cloud",
      category: "os",
      title: "AWS（S3 / EC2）— クラウドコンピューティング革命",
      enTitle: "Amazon Web Services (S3 & EC2)",
      creators: "アンディ・ジャシー / ジェフ・ベゾスら（Amazon）",
      summary: "物理サーバの調達・データセンター契約を不要にし、API1本・従量課金で世界中へインフラを立ち上げる時代を拓いた。",
      background: "急成長するAmazon社内で各チームがバラバラにデータベースやストレージを構築しており、開発速度が低下していたため、社内向けに共通インフラAPIを整備した。",
      breakthrough: "「外部の企業も同じ課題を抱えているはずだ」と気づき、ストレージ（S3）と仮想サーバ（EC2）を誰でもクレジットカード1枚で使える公共インフラとして一般公開した。",
      impact: "スタートアップの初期投資を劇的に下げ、Netflix・Airbnb・Slackなど無数のWebサービスが世界規模へ急成長する原動力となった。",
      codeOrSpec: "物理調達(数ヶ月・数千万円) → API起動(数十秒・時間単位課金)",
      relatedIds: ["rdb-sql", "docker", "kubernetes"]
    },
    {
      id: "iphone",
      year: "2007",
      era: "cloud",
      category: "product",
      title: "iPhone — マルチタッチとモバイルOSの革命",
      enTitle: "Apple iPhone (Project Purple) & App Store",
      creators: "スティーブ・ジョブズ / ジョニー・アイブ / スコット・フォーストールら",
      summary: "物理キーボードとスタイラスを排し、指先の直接操作とデスクトップ級のOS・フルブラウザを手のひらに凝縮した。",
      background: "当時の携帯電話はキャリア主導の閉じたミニブラウザと硬い物理ボタンが主流で、PCのインターネット体験とは別世界だった。",
      breakthrough: "静電容量式マルチタッチパネルと慣性スクロールの心地よさ、UNIXベースのiOS、そして2008年のApp Storeによるアプリ流通エコシステムを統合した。",
      impact: "モバイルファースト時代を切り開き、位置情報・カメラ・常時接続を前提としたSNS、配車、決済、AIアプリへと社会のあり方を変えた。",
      codeOrSpec: "iPod + Phone + Internet Communicator = 全面マルチタッチ端末",
      relatedIds: ["macos-macintosh", "android"]
    },
    {
      id: "github",
      year: "2008",
      era: "cloud",
      category: "web",
      title: "GitHub — ソーシャルコーディングとOSS協働の広場",
      enTitle: "GitHub & Pull Request Workflow",
      creators: "トム・プレストン＝ワーナー / クリス・ワンストラス / PJ・ハイエット",
      summary: "難解だったGitにWeb UIとFork／Pull Requestの体験を与え、世界中の開発者が協力してソフトウェアを育てる文化を定着させた。",
      background: "Gitは高機能だったが、パッチをメーリングリストで送り合う従来方式は新規参加者にとってハードルが高かった。",
      breakthrough: "リポジトリのフォーク、差分レビュー、Issue管理、Pages公開、のちにGitHub Actions（CI/CD）までを1つのソーシャル体験に統合した。",
      impact: "オープンソースへの貢献が日常化し、現代のエンジニアリング採用・学習・ドキュメント公開の標準プラットフォームとなった。",
      codeOrSpec: "Fork → Branch → Commit → Pull Request → Review → Merge",
      relatedIds: ["git", "gnu-oss", "copilot"]
    },
    {
      id: "android",
      year: "2008",
      era: "cloud",
      category: "os",
      title: "Android — オープンなモバイルエコシステムの拡大",
      enTitle: "Android OS (Open Handset Alliance)",
      creators: "アンディ・ルービンら / Google",
      summary: "Linuxカーネルの上に構築されたオープンソースのモバイルOS。世界中の多様なメーカー端末を通じてスマートフォンを全人類へ普及させた。",
      background: "もともとデジタルカメラ向けOSとして開発が始まったが、携帯電話市場の可能性に舵を切り、2005年にGoogleが買収した。",
      breakthrough: "端末メーカー各社が自由に採用・カスタマイズできるオープンソース戦略を取り、多様な価格帯・画面サイズ・ハードウェア革新を呼び込んだ。",
      impact: "世界シェア7割超のモバイルOSとなり、新興国を含む数十億人が初めてインターネットに触れる窓口となった。",
      codeOrSpec: "Linux Kernel + ART Runtime + Open Source Ecosystem",
      relatedIds: ["linux", "java", "iphone"]
    },
    {
      id: "nodejs",
      year: "2009",
      era: "cloud",
      category: "lang",
      title: "Node.js & npm — サーバ側へ進出したJavaScript",
      enTitle: "Node.js (V8 + Event Loop) & npm",
      creators: "ライアン・ダール / アイザック・シュルーター",
      summary: "ChromeのV8エンジンをブラウザの外へ取り出し、非同期イベント駆動I/Oと世界最大のパッケージ網npmでWeb開発を一変させた。",
      background: "従来のWebサーバは1接続ごとに重いスレッドを消費し、同時接続数が増えるとメモリを圧迫する課題があった。",
      breakthrough: "シングルスレッドのノンブロッキングI/OとJavaScriptのコールバック設計を組み合わせ、フロントとバックエンドを同一言語で書けるようにした。",
      impact: "ビルドツール、APIサーバ、Electronアプリ、エッジランタイムまで、現代のJavaScript/TypeScript開発基盤の土台となった。",
      codeOrSpec: "const http = require('http');\nhttp.createServer((req, res) => res.end('OK')).listen(3000);",
      relatedIds: ["javascript", "typescript", "react"]
    },

    // --- 2012-2019: 深層学習とコンテナ ---
    {
      id: "alexnet",
      year: "2012",
      era: "modern",
      category: "ai",
      title: "AlexNet — GPUが開いたディープラーニング革命",
      enTitle: "AlexNet (ImageNet ILSVRC 2012)",
      creators: "アレックス・クリジェフスキー / イリヤ・サツケバー / ジェフリー・ヒントン",
      summary: "画像認識コンペで従来手法に10ポイント以上の大差をつけて圧勝。ゲーム用GPUによる深層ニューラルネット学習の時代を告げた。",
      background: "ニューラルネットワークは計算量不足とデータ不足から「AIの冬」を経験し、当時は手作りの特徴量設計（SIFTなど）が主流だった。",
      breakthrough: "大量のラベル付き画像（ImageNet）、ReLU活性化関数・Dropout、そして2枚のコンシューマー向けGPU（GTX 580）での並列学習を組み合わせ、圧倒的精度を叩き出した。",
      impact: "音声認識、自動運転、医療画像診断、そしてNVIDIAのAIインフラ時代と現在の生成AIブームへの決定的な転換点となった。",
      codeOrSpec: "Top-5 Error: 26.2% (従来) → 15.3% (AlexNet on 2× NVIDIA GPU)",
      relatedIds: ["python", "transformer", "chatgpt"]
    },
    {
      id: "typescript",
      year: "2012",
      era: "modern",
      category: "lang",
      title: "TypeScript — 大規模開発に耐える静的型付きJS",
      enTitle: "TypeScript Programming Language",
      creators: "アンダース・ヘルスバーグ（Microsoft）",
      summary: "JavaScriptの完全上位互換を保ちながら静的型チェックと高度な補完を導入し、現代Webフロントエンドの事実上の標準言語へ。",
      background: "Webアプリが大規模化するにつれ、動的型付けのJavaScriptでは実行時までバグに気づけず、リファクタリングが困難になっていた。",
      breakthrough: "既存のJS資産をそのまま活かせる段階的型付け（Gradual Typing）と構造的部分型を採用。エディタ（VS Code）と連携した補完体験が開発者の心を掴んだ。",
      impact: "React・Next.js・Vue・Node.jsなど現代のWeb開発現場で標準採用され、品質と開発速度を両立させている。",
      codeOrSpec: "interface Milestone { id: string; year: string; title: string; }",
      relatedIds: ["javascript", "react", "vscode"]
    },
    {
      id: "docker",
      year: "2013",
      era: "modern",
      category: "os",
      title: "Docker — 「自分の環境では動く」を終わらせたコンテナ",
      enTitle: "Docker Container Platform",
      creators: "ソロモン・ハイクス（dotCloud）",
      summary: "アプリと依存ライブラリ一式を軽量なコンテナイメージに梱包し、開発PCから本番クラウドまで同一動作を保証した。",
      background: "仮想マシン（VM）はOS丸ごと起動するため重く、一方で直接インストールすると開発環境と本番環境の差異による障害が頻発していた。",
      breakthrough: "Linuxカーネル既存機能（Namespaces / cgroups / UnionFS）を、Dockerfileと`docker run`という驚くほどシンプルな開発者体験に包み直してオープンソース公開した。",
      impact: "マイクロサービス、CI/CD、再現可能な開発環境の標準となり、Kubernetesと合わせてクラウドネイティブ時代の中核を担う。",
      codeOrSpec: "FROM node:22-alpine\nCOPY . /app\nCMD [\"node\", \"server.js\"]",
      relatedIds: ["linux", "aws-cloud", "kubernetes"]
    },
    {
      id: "react",
      year: "2013",
      era: "modern",
      category: "web",
      title: "React — 宣言的UIとコンポーネント設計の定着",
      enTitle: "React & Virtual DOM (Meta / Facebook)",
      creators: "ジョーダン・ウォーク（Facebook）",
      summary: "「状態（State）からUIを関数のように描く」宣言的モデルとコンポーネント分割により、複雑なWebアプリの設計手法を一新した。",
      background: "Facebookのニュースフィードやチャットのようにリアルタイムに状態が変化する画面では、jQuery等の手動DOM操作がスパゲッティ化しバグの温床になっていた。",
      breakthrough: "HTMLライクなJSXをJS内に書く大胆な設計と、単方向データフロー＋差分更新（Virtual DOM）を導入。発表当初は懐疑的だった開発者も、保守性の高さに魅了された。",
      impact: "Vue、Svelte、SwiftUI、Jetpack Compose、Flutterに至るまで、現代のあらゆるUIフレームワークが宣言的UIへ収斂した。",
      codeOrSpec: "UI = f(state)  // 状態が変わればUIが宣言的に再描画される",
      relatedIds: ["javascript", "typescript", "nodejs"]
    },
    {
      id: "kubernetes",
      year: "2014",
      era: "modern",
      category: "os",
      title: "Kubernetes — 数千台のコンテナを自律運用する頭脳",
      enTitle: "Kubernetes (Project Borg Heritage)",
      creators: "ジョー・ベダ / ブレンダン・バーンズ / クレイグ・マクラッキー（Google）",
      summary: "Google社内システム『Borg』の知見をオープンソース化し、障害復旧・自動スケール・無停止デプロイを宣言的に自動化した。",
      background: "Dockerでコンテナ化が進んだ結果、本番環境で数百〜数万のコンテナをどのサーバに配置し、落ちた時にどう復旧するかという運用課題が浮上した。",
      breakthrough: "「あるべき状態（Desired State）」をYAMLで宣言すれば、コントローラループが常に現実を理想へ近づけ続ける自己修復アーキテクチャを確立した。",
      impact: "AWS・GCP・Azureすべてが対応するクラウド共通のOSレイヤーとなり、現代の大規模WebサービスとAI学習クラスタを支えている。",
      codeOrSpec: "apiVersion: apps/v1\nkind: Deployment\nspec: { replicas: 3 }",
      relatedIds: ["docker", "aws-cloud"]
    },
    {
      id: "rust",
      year: "2015",
      era: "modern",
      category: "lang",
      title: "Rust 1.0 — ガベージコレクション無しのメモリ安全性",
      enTitle: "Rust Programming Language 1.0",
      creators: "グレイドン・ホアレ / Mozilla Research & Community",
      summary: "C/C++級の実行速度を保ちながら、コンパイル時の『所有権・借用チェック』でメモリ脆弱性とデータ競合を根絶するシステム言語。",
      background: "ブラウザやOSの重大セキュリティ脆弱性の約7割がメモリ管理ミス（解放後使用やバッファオーバーフロー）に起因していたが、GC付き言語では速度要件を満たせなかった。",
      breakthrough: "値ごとに唯一の所有者を持たせ、コンパイラがメモリの寿命を静的に検証する『ボローチェッカー』を実用化。安全と高速の二律背反を打ち破った。",
      impact: "Linuxカーネル、Windows、ブラウザ、クラウド基盤、高速開発ツール群に採用され、次世代システム開発の主役となっている。",
      codeOrSpec: "let s = String::from(\"safe\");\nlet r = &s; // 借用ルールをコンパイル時に保証",
      relatedIds: ["c-lang", "linux"]
    },
    {
      id: "vscode",
      year: "2015",
      era: "modern",
      category: "product",
      title: "Visual Studio Code & LSP — 開発エディタの統一",
      enTitle: "VS Code & Language Server Protocol",
      creators: "エーリヒ・ガンマら（Microsoft）",
      summary: "Web技術（Electron/TypeScript）で作られた軽量エディタと、言語補完を共通化するLSPにより、世界中の開発環境を刷新。",
      background: "かつては言語ごとに巨大な専用IDE（EclipseやVisual Studio等）を使い分けるか、軽量だが設定が難しいエディタを自分で組み上げる必要があった。",
      breakthrough: "エディタ本体と言語解析を分離する『Language Server Protocol（LSP）』を標準化し、拡張機能マーケットで全言語へ統一的な補完・デバッグ体験を届けた。",
      impact: "圧倒的シェアのエディタとなっただけでなく、LSPはNeovimやZedにも普及し、さらにAIコーディング統合の舞台にもなった。",
      codeOrSpec: "Editor ←(JSON-RPC / LSP)→ Language Server (TS / Rust / Python...)",
      relatedIds: ["typescript", "nodejs", "copilot"]
    },
    {
      id: "transformer",
      year: "2017",
      era: "modern",
      category: "ai",
      title: "Transformer — 「Attention Is All You Need」",
      enTitle: "Transformer Architecture (Google Research)",
      creators: "アシーシュ・ヴァスワニら8名（Google Brain / Research）",
      summary: "逐次処理だったRNNを廃止し、文章全体の関係性を並列計算する『自己注意機構（Self-Attention）』で生成AI時代の扉を開いた。",
      background: "従来の自然言語処理（LSTM等）は単語を1語ずつ順番に処理するため、長い文脈を忘れやすく、GPUによる大規模並列学習にも限界があった。",
      breakthrough: "文中のあらゆる単語同士の関連度を一度に行列計算するSelf-Attentionのみで構成したアーキテクチャを提案。データ量と計算量を増やすほど性能が伸びるスケーリング特性を引き出した。",
      impact: "GPT、BERT、Claude、Gemini、さらには画像・動画・音声モデルまで、現代のほぼすべての大規模AIモデルの共通設計図となった。",
      codeOrSpec: "Attention(Q, K, V) = softmax(Q Kᵀ / √d_k) V",
      relatedIds: ["alexnet", "chatgpt", "ai-agents"]
    },

    // --- 2020-2026: 生成AIとエージェント ---
    {
      id: "copilot",
      year: "2021–2022",
      era: "genai",
      category: "product",
      title: "GitHub Copilot — AIペアプログラミングの幕開け",
      enTitle: "GitHub Copilot (AI Code Completion)",
      creators: "GitHub / OpenAI",
      summary: "エディタ上でコメントや文脈から次のコードブロックを瞬時に提案し、プログラミングの書き方そのものを変え始めた。",
      background: "従来のコード補完は変数名やメソッド候補の提示にとどまり、定型処理やテストコード、アルゴリズム実装は毎回人間が一から入力していた。",
      breakthrough: "膨大な公開コードで学習した大規模言語モデル（Codex等）をエディタへ低遅延統合。関数名や日本語コメントを書くだけで実装案が浮かび上がる体験を実用化した。",
      impact: "ソフトウェア開発が「構文を暗記して打つ作業」から「意図を設計し、AIの出力を検証する作業」へシフトする起点となった。",
      codeOrSpec: "// 歴史年表を年代昇順でフィルタして返す\n→ AIが関数実装とエッジケース処理を即座に補完",
      relatedIds: ["vscode", "github", "chatgpt", "ai-agents"]
    },
    {
      id: "chatgpt",
      year: "2022",
      era: "genai",
      category: "ai",
      title: "ChatGPT — 対話UIが引き起こした生成AIの社会浸透",
      enTitle: "ChatGPT (RLHF + Conversational LLM)",
      creators: "OpenAI",
      summary: "人間のフィードバックによる強化学習（RLHF）とシンプルなチャット画面を掛け合わせ、2ヶ月で1億ユーザーに達した歴史的製品。",
      background: "GPT-3などの高性能LLMは既に存在していたが、APIやプレイグラウンドは専門家にしか扱いにくく、一般には「文章の続きを予測する研究技術」に留まっていた。",
      breakthrough: "『人間の意図に沿って対話する』ようRLHFで調整し、誰でもブラウザで質問できるチャットUIとして公開したことで、技術から製品への劇的なブレイクスルーが起きた。",
      impact: "検索・文書作成・翻訳・学習・プログラミングの常識を塗り替え、Google Gemini、Anthropic Claudeらとの激しい技術革新競争を加速させた。",
      codeOrSpec: "事前学習(大量テキスト) → 指示チューニング(SFT) → RLHF(人間の好み学習)",
      relatedIds: ["transformer", "copilot", "ai-agents"]
    },
    {
      id: "multimodal-reasoning",
      year: "2023–2025",
      era: "genai",
      category: "ai",
      title: "マルチモーダル＆推論モデル（思考の連鎖）",
      enTitle: "Multimodal Foundation Models & Test-Time Reasoning",
      creators: "OpenAI / Google DeepMind / Anthropic / Meta / OSSコミュニティ",
      summary: "テキストだけでなく画像・音声・動画を統合理解し、回答前に段階的に思考・検証する推論モデルが登場。",
      background: "初期のチャットAIは直感的な即答に強くても、複雑な数学証明・多段階デバッグ・視覚情報の正確な読み取りでは誤り（ハルシネーション）が目立った。",
      breakthrough: "テキスト・視覚・音声を単一空間で扱うネイティブマルチモーダル化と、推論時に追加計算を使って自己検証する『Test-Time Compute（推論時スケーリング）』が確立された。",
      impact: "UIスクリーンショットからのコード生成、難解なバグの根本原因解析、科学研究の仮説検証など、高度な知的作業の相棒へと進化した。",
      codeOrSpec: "入力(Text+Image+Audio) → 内部思考・検証(Reasoning) → 構造化出力",
      relatedIds: ["chatgpt", "ai-agents"]
    },
    {
      id: "ai-agents",
      year: "2025–2026",
      era: "genai",
      category: "product",
      title: "自律型コーディングエージェントと開発の再定義",
      enTitle: "Autonomous Coding Agents, MCP & Spec-Driven Engineering",
      creators: "グローバルAI・開発ツールエコシステム",
      summary: "AIがツール呼び出し（MCP）・ターミナル実行・テスト検証・PR作成まで自律的に連携し、1人の開発者が製品全体を構築できる時代へ。",
      background: "チャット欄からコードをコピペする運用では、複数ファイルにまたがる設計変更やビルドエラーの解消を人間が何度も仲介するボトルネックがあった。",
      breakthrough: "モデルがファイル読込・編集・コマンド実行・ブラウザ検証をループで自律遂行するエージェント基盤と、外部ツール連携の標準規格（MCP等）が整備された。",
      impact: "エンジニアの役割は『1行ずつ手打ちする実装者』から『問題定義・アーキテクチャ設計・品質監査を担う指揮者』へと大きく拡張されつつある。",
      codeOrSpec: "Goal → Plan → Code Edit → Run Tests → Verify UI → Deploy",
      relatedIds: ["copilot", "chatgpt", "multimodal-reasoning"]
    }
  ],

  productStories: [
    {
      id: "unix-c",
      name: "UNIX & C言語",
      year: "1969–1973",
      origin: "ベル研究所（米国ニュージャージー州）",
      creator: "ケン・トンプソン / デニス・リッチー",
      tagline: "中止プロジェクトの余り物マシンと宇宙ゲームから、世界のOS標準が生まれた。",
      stages: [
        {
          step: "STAGE 01 / 発端・制約",
          title: "巨大OS計画『Multics』の撤退",
          body: "高機能を目指しすぎた共同開発OS『Multics』からベル研が撤退。トンプソンはせっかく作った太陽系航行ゲーム『Space Travel』を走らせる計算機を失った。"
        },
        {
          step: "STAGE 02 / 試作・失敗",
          title: "倉庫の隅のPDP-7と妻の帰省中の1ヶ月",
          body: "部署の隅に放置されていた旧式ミニコンPDP-7を発見。妻が里帰りした1ヶ月間で、ファイルシステム・シェル・エディタ・アセンブラを1週間ずつ書き上げた。"
        },
        {
          step: "STAGE 03 / 突破口",
          title: "パイプの発明とC言語による書き直し",
          body: "1973年、リッチーが開発したC言語でUNIXカーネルを書き直したことで特定ハードウェア依存から脱却。さらに「コマンドをパイプ(|)で繋ぐ」機構が圧倒的な生産性を生んだ。"
        },
        {
          step: "STAGE 04 / 公開・波及",
          title: "大学へのソース配布から世界標準へ",
          body: "独禁法の制約でAT&TがOSを外販できなかったため、大学へほぼ実費でソースコードを提供。BSDやLinux、のちのmacOS・Androidへと全ITインフラへ広がった。"
        }
      ],
      before: "OSはハードウェア機種ごとにアセンブリ言語で専用開発され、巨大で閉じた存在だった。",
      after: "小さなツールを組み合わせて複雑な処理を組み立て、C言語で別機種へ移植できる現代OSの雛形が完成。",
      artifactLabel: "UNIX パイプ哲学の実例（1970年代〜現在まで不変）",
      artifactCode: "# 小さな単機能コマンドを繋ぎ、ログから頻出IP上位5件を抽出\ncat server.log | cut -d' ' -f1 | sort | uniq -c | sort -nr | head -n 5",
      lesson: "教訓：制約の厳しい環境で「本当に必要な最小構造」を削り出した設計ほど、50年を超えて生き残る。"
    },
    {
      id: "macintosh",
      name: "Macintosh",
      year: "1979–1984",
      origin: "Apple（米国カリフォルニア州クパチーノ）",
      creator: "ジェフ・ラスキン / スティーブ・ジョブズ / ビル・アトキンソン / スーザン・ケア",
      tagline: "研究所の実験機GUIを「誰もが笑顔で触れる家電」へ昇華させた執念の製品化。",
      stages: [
        {
          step: "STAGE 01 / 発端・制約",
          title: "「説明書なしで使える家電型PC」の構想",
          body: "ジェフ・ラスキンが安価で一体型の個人向けコンピュータを企画。一方ジョブズはXerox PARCで見たAltoのGUIに雷に打たれたような衝撃を受け、計画を主導し始めた。"
        },
        {
          step: "STAGE 02 / 試作・失敗",
          title: "128KBメモリの極限制約と社内対立",
          body: "先行機Lisaは1万ドルと高価すぎて失速。Macintoshチームは別棟に海賊旗を掲げ、わずか128KBのRAMにOS・フォント・図形描画エンジンを詰め込む壮絶な最適化に挑んだ。"
        },
        {
          step: "STAGE 03 / 突破口",
          title: "QuickDrawと親しみやすいアイコン言語",
          body: "ビル・アトキンソンが重なり合うウィンドウを高速描画するQuickDrawを実装し、スーザン・ケアがゴミ箱・爆弾・笑顔の起動アイコンなど温かみのある視覚言語を創造した。"
        },
        {
          step: "STAGE 04 / 公開・波及",
          title: "『Hello』と喋った1984年の発表会",
          body: "スーパーボウルCM『1984』に続き、壇上でMac自身が音声合成で自己紹介。LaserWriterとPageMakerの登場で出版業界を変革し、GUI時代の決定的な幕開けとなった。"
        }
      ],
      before: "コンピュータは専門家がコマンド文字列を暗記して命令する無愛想な機械だった。",
      after: "デスクトップ・ファイル・ゴミ箱という現実世界のメタファーで、誰もが直感的に操作できる道具へ。",
      artifactLabel: "Macintosh UI設計原則（Human Interface Guidelines 1984）",
      artifactCode: "1. 直接操作（Direct Manipulation）: アイコンを掴んで動かす\n2. 見て選ぶ（See-and-Point）: 暗記ではなくメニューから選ぶ\n3. WYSIWYG: 画面に映った通りに印刷される",
      lesson: "教訓：技術の発明（PARC）と、人間が愛せる製品への仕上げ（Apple）は別次元のクラフトマンシップを要する。"
    },
    {
      id: "www-story",
      name: "World Wide Web",
      year: "1989–1993",
      origin: "CERN（スイス・ジュネーブ）",
      creator: "ティム・バーナーズ＝リー / ロバート・カイリュー",
      tagline: "上司に『曖昧だが面白い』と評された1通の提案書が、人類の情報インフラになった。",
      stages: [
        {
          step: "STAGE 01 / 発端・制約",
          title: "入れ替わる研究者と散逸するドキュメント",
          body: "CERNでは各国から来た物理学者が独自の端末で資料を残して去っていくため、誰が何をどこに書いたか追えなくなっていた。"
        },
        {
          step: "STAGE 02 / 試作・失敗",
          title: "メモ『Information Management: A Proposal』",
          body: "1989年3月に提出した提案書は当初すぐには承認されなかったが、上司マイク・センダルは表紙に「Vague, but exciting（曖昧だが面白い）」と書き残し、開発を黙認した。"
        },
        {
          step: "STAGE 03 / 突破口",
          title: "NeXTcube上での3要素統合と緩やかな設計",
          body: "リンク切れを許容し中央登録を不要にする「疎結合」な設計を採用。URL・HTTP・HTMLを1990年クリスマスまでに実装し、電話帳検索を最初のキラー用途にして社内で広めた。"
        },
        {
          step: "STAGE 04 / 公開・波及",
          title: "1993年の無償開放とMosaicブラウザの爆発",
          body: "CERNがWeb技術の権利を無償公開したことで、画像表示に対応したブラウザ『Mosaic』が登場。わずか数年で世界中の大学・企業・個人がWebサイトを開設した。"
        }
      ],
      before: "ネット上の情報取得はFTPやGopherなどバラバラな手順が必要で、文書同士を自由に横断できなかった。",
      after: "クリックひとつで世界中のテキスト・画像・アプリへ飛び移れる単一のオープン情報空間が誕生。",
      artifactLabel: "世界初のWebページ（1991年 info.cern.ch 構造）",
      artifactCode: "<TITLE>The World Wide Web project</TITLE>\n<H1>World Wide Web</H1>\nThe WorldWideWeb (W3) is a wide-area\n<A HREF=\"WhatIs.html\">hypermedia</A> information retrieval initiative...",
      lesson: "教訓：完璧な統制より『誰でも参加できるシンプルな標準と無償開放』が爆発的なネットワーク効果を生む。"
    },
    {
      id: "linux-story",
      name: "Linux",
      year: "1991–1994",
      origin: "ヘルシンキ大学（フィンランド）",
      creator: "リーナス・トーバルズ & 世界中の開発者",
      tagline: "学生の小さな実験コードが、世界中のハッカーの協働で商用OSを凌駕するまで。",
      stages: [
        {
          step: "STAGE 01 / 発端・制約",
          title: "高価なUNIXと機能制限のあるMINIX",
          body: "21歳の学生リーナスはローンで買ったIntel 386 PCでUNIXを動かしたかったが、商用UNIXは高額で、教育用OS『MINIX』はライセンス上、改良版の再配布が禁じられていた。"
        },
        {
          step: "STAGE 02 / 試作・失敗",
          title: "端末エミュレータからタスク切替へ",
          body: "大学のUNIXへ接続する端末ソフトを書き始めたところ、画面に「AAAA」と「BBBB」を交互に出すマルチタスク実験に熱中し、気づけばディスクドライバとOS本体になっていた。"
        },
        {
          step: "STAGE 03 / 突破口",
          title: "『趣味で作っている』投稿とGPL採用",
          body: "1991年8月、comp.os.minixに「どんな機能が欲しいか教えてほしい」と投稿。当初の独自ライセンスをGPL v2へ切り替えたことで、世界中の開発者が安心してパッチを送り始めた。"
        },
        {
          step: "STAGE 04 / 公開・波及",
          title: "頻繁なリリースが品質を押し上げた",
          body: "「早く出し、頻繁に出せ」の姿勢でバグが数時間以内に世界中から修正される好循環が成立。サーバ市場を制し、クラウドとAndroidの土台となった。"
        }
      ],
      before: "OS開発は巨大企業が数千人の社員を閉鎖環境で雇って行うものだと信じられていた。",
      after: "インターネット経由の分散オープンソース開発で、世界最高水準の基盤ソフトウェアを構築できることが証明された。",
      artifactLabel: "Linux 0.01 公開時の歴史的アナウンス（要旨）",
      artifactCode: "Hello everybody out there using minix -\nI'm doing a (free) operating system (just a hobby,\nwon't be big and professional like gnu) for 386(486) AT clones.",
      lesson: "教訓：最初から壮大な計画を立てるより、動く最小版を公開して仲間を巻き込む方が遠くまで到達できる。"
    },
    {
      id: "javascript-story",
      name: "JavaScript",
      year: "1995",
      origin: "Netscape Communications（米国マウンテンビュー）",
      creator: "ブレンダン・アイク",
      tagline: "締切わずか10日間。急造のブラウザ用グルー言語が、世界の標準実行基盤になるまで。",
      stages: [
        {
          step: "STAGE 01 / 発端・制約",
          title: "ブラウザ戦争と「HTMLに動きを」という急務",
          body: "1995年、Netscape NavigatorはMicrosoftとのブラウザ戦争を控えていた。プロ向けにはJavaアプレットを推しつつ、デザイナーや初心者もHTMLに書ける軽量言語が急遽必要になった。"
        },
        {
          step: "STAGE 02 / 試作・失敗",
          title: "1995年5月、10日間のプロトタイプ開発",
          body: "本来Schemeをブラウザに載せるつもりで入社したアイクに、経営陣は「Javaに似た見た目で、しかも10日後のデモに間に合わせろ」と命じた。型変換の癖など急造の痕跡がここに残った。"
        },
        {
          step: "STAGE 03 / 突破口",
          title: "ECMAScript標準化とV8エンジンの超高速化",
          body: "当初は『おもちゃ言語』と軽視されたが、Ajax（Gmail/Google Maps）で価値が再発見され、2008年のChrome V8エンジンがJITコンパイルで実行速度を劇的に引き上げた。"
        },
        {
          step: "STAGE 04 / 公開・波及",
          title: "Node.js・ES6・TypeScriptによる完全進化",
          body: "2015年のES6（ES2015）で言語仕様が近代化され、TypeScriptやReactのエコシステムと結びつき、Web・モバイル・サーバを貫く最大の言語圏となった。"
        }
      ],
      before: "Webページはリンクを押すたびに画面全体が真っ白になって再読込される静的文書だった。",
      after: "ブラウザ上で地図も表計算もAIスタジオも滑らかに動く、インストール不要のアプリ実行基盤へ。",
      artifactLabel: "1995年のコールバック設計から現代のasync/awaitへ",
      artifactCode: "// 現代のJavaScript (ES2017+): 非同期通信を同期処理のように記述\nconst res = await fetch('/api/milestones');\nconst items = await res.json();",
      lesson: "教訓：完璧な仕様よりも「すでに全員の手元に配られている実行環境（配布力）」が覇権を決めることがある。"
    },
    {
      id: "git-story",
      name: "Git",
      year: "2005",
      origin: "Linuxカーネル開発コミュニティ",
      creator: "リーナス・トーバルズ / 濱野純（メンテナ）",
      tagline: "ツール利用停止の危機から2週間で誕生。開発者の『ブランチ恐怖症』を終わらせた。",
      stages: [
        {
          step: "STAGE 01 / 発端・制約",
          title: "BitKeeper無償提供の打ち切り",
          body: "2005年4月、Linuxカーネル開発を支えていた商用管理ツールBitKeeperのライセンス問題が噴出し、代替のオープンソース管理システムが突然必要になった。"
        },
        {
          step: "STAGE 02 / 試作・失敗",
          title: "既存ツール（CVS / Subversion）への強烈な不満",
          body: "既存の中央集権型ツールは遅く、ネットワーク必須で、ブランチ統合（マージ）が地獄のように壊れやすかった。リーナスは「3秒以内にパッチを適用でき、改ざん不能なもの」を自作する決断をした。"
        },
        {
          step: "STAGE 03 / 突破口",
          title: "差分ではなく「コンテンツアドレス型スナップショット」",
          body: "ファイル内容と履歴をSHA-1ハッシュのDAG（有向非巡回グラフ）で管理する発想を採用。わずか10日でセルフホストに成功し、その後メンテナを引き継いだ濱野純が使いやすく磨き上げた。"
        },
        {
          step: "STAGE 04 / 公開・波及",
          title: "GitHubとの化学反応で世界標準へ",
          body: "ブランチを気軽に作って実験・レビュー・統合できる体験が世界中の開発者を虜にし、Subversionから完全交代。現代チーム開発の空気のようなインフラになった。"
        }
      ],
      before: "ブランチを切ると統合時に大惨事が起きるため、開発者は恐る恐る単一幹線へコミットしていた。",
      after: "機能ごとに瞬時にブランチを作り、安全に実験・レビュー・ロールバックできる開発体験が当たり前に。",
      artifactLabel: "Gitの内部構造（すべてがハッシュで結びつく不変グラフ）",
      artifactCode: "Commit (SHA) → Tree (ディレクトリ構成) → Blob (ファイル実体)\n  └─ Parent Commit (過去への暗号学的チェーン)",
      lesson: "教訓：データ構造を本質から正しく設計すれば、操作の高速性と安全性は後から自然に付いてくる。"
    },
    {
      id: "aws-story",
      name: "AWS（クラウド）",
      year: "2002–2006",
      origin: "Amazon（米国シアトル）",
      creator: "ジェフ・ベゾス / アンディ・ジャシー / クリス・ピンカム",
      tagline: "ECサイトの社内システム刷新から生まれた、デジタル時代の『電力網』。",
      stages: [
        {
          step: "STAGE 01 / 発端・制約",
          title: "成長痛に苦しむAmazon社内インフラ",
          body: "2000年代初頭、Amazonの開発チームは新機能を作るたびに毎回データベースやサーバ構成をゼロから構築しており、7割の時間を差別化にならないインフラ作業に奪われていた。"
        },
        {
          step: "STAGE 02 / 試作・失敗",
          title: "「すべてをAPIで繋げ」という有名な社内指令",
          body: "ジェフ・ベゾスが社内全チームに対し、データ共有は例外なくサービスAPI経由で行うよう徹底。同時に「自社インフラ運営ノウハウ自体が商品になる」という仮説が浮上した。"
        },
        {
          step: "STAGE 03 / 突破口",
          title: "S3とEC2の衝撃 — 1時間0.10ドルのサーバ",
          body: "2006年にオブジェクトストレージS3、続いて仮想サーバEC2をリリース。南アフリカの開発拠点で生まれたEC2は、数ヶ月かかったサーバ調達を数分のAPI呼び出しへ短縮した。"
        },
        {
          step: "STAGE 04 / 公開・波及",
          title: "スタートアップ黄金期とクラウド標準化",
          body: "初期設備投資なしで世界規模サービスを立ち上げられるようになり、Microsoft AzureやGoogle Cloudも追随。企業ITは「所有から利用へ」と完全に転換した。"
        }
      ],
      before: "Webサービスを始めるだけで数千万円のサーバ購入とデータセンター契約、数ヶ月の納期が必要だった。",
      after: "使った分だけの従量課金で、個人が数分で世界中にサーバを展開できる時代へ。",
      artifactLabel: "Infrastructure as Code（インフラもプログラムで記述）",
      artifactCode: "resource \"aws_instance\" \"web\" {\n  ami           = \"ami-0abcdef1234567890\"\n  instance_type = \"t3.micro\"\n}",
      lesson: "教訓：自社の最も痛切な業務課題を徹底的に抽象化すると、業界全体を変えるプラットフォームが生まれる。"
    },
    {
      id: "iphone-story",
      name: "iPhone",
      year: "2004–2007",
      origin: "Apple（極秘コードネーム：Project Purple）",
      creator: "スティーブ・ジョブズ / ジョニー・アイブ / エンジニアリングチーム",
      tagline: "失敗作コラボ携帯の挫折から極秘チームが立ち上がり、携帯電話を再発明した3年間。",
      stages: [
        {
          step: "STAGE 01 / 発端・制約",
          title: "音楽携帯『ROKR』の失敗とiPodへの危機感",
          body: "携帯電話が音楽再生機能を持ち始め、主力商品iPodの将来が脅かされていた。モトローラと組んだ『ROKR E1』は使い勝手が悪く、ジョブズは自社開発を決意した。"
        },
        {
          step: "STAGE 02 / 試作・失敗",
          title: "クリックホイール携帯案のボツとタブレット転用",
          body: "当初はiPodのホイールで番号を回す試作機も作られたが操作が最悪だった。そこで別室で研究されていた『マルチタッチ・タブレット』の技術をポケットサイズへ縮小する賭けに出た。"
        },
        {
          step: "STAGE 03 / 突破口",
          title: "デスクトップOSの縮小版とゴリラガラス",
          body: "携帯用の簡易OSではなくMac OS X（UNIX）を中核に採用。さらに発表直前、鍵とポケットに入れた試作機の樹脂画面が傷だらけになったのを見たジョブズが、急遽強化ガラスへ変更させた。"
        },
        {
          step: "STAGE 04 / 公開・波及",
          title: "2007年基調講演とApp Storeエコシステム",
          body: "まだバグだらけの試作機を「決まった順番で操作する黄金ルート」で完璧に実演。翌年App Storeが開設されると、世界中の開発者がスマホアプリ経済圏を爆発させた。"
        }
      ],
      before: "物理ボタンと小さな画面、通信キャリアが決めたメニューの中でしか動けない携帯電話。",
      after: "アプリごとにUIが自在に変化する全面ガラスの『ポケットの中の汎用コンピュータ』へ。",
      artifactLabel: "2007年 Macworld 発表フレーズ",
      artifactCode: "1. A widescreen iPod with touch controls\n2. A revolutionary mobile phone\n3. A breakthrough Internet communications device\n→ \"These are not three separate devices. This is one device.\"",
      lesson: "教訓：既存カテゴリーの延長ではなく、利用者の不満を根本から問い直すことで新市場が生まれる。"
    },
    {
      id: "docker-story",
      name: "Docker",
      year: "2010–2013",
      origin: "dotCloud（米国サンフランシスコ）",
      creator: "ソロモン・ハイクス",
      tagline: "苦戦していたPaaS企業の社内ツール公開が、インフラ業界の常識を5分で変えた。",
      stages: [
        {
          step: "STAGE 01 / 発端・制約",
          title: "PaaS事業『dotCloud』の苦戦",
          body: "dotCloud社はHerokuのようなアプリ公開基盤を提供していたが、競合に押され事業は伸び悩んでいた。しかし裏側で動かしていたコンテナ管理基盤だけは非常に出来が良かった。"
        },
        {
          step: "STAGE 02 / 試作・失敗",
          title: "Linuxコンテナ技術は既にあったが難しすぎた",
          body: "LinuxのLXCやcgroupsは2000年代後半から存在したが、設定が複雑すぎて一般の開発者が日常的に扱える代物ではなかった。"
        },
        {
          step: "STAGE 03 / 突破口",
          title: "PyCon 2013での5分間ライトニングトーク",
          body: "2013年3月、ハイクスは社内ツールを『Docker』としてオープンソース化し、わずか5分のデモを披露。OSイメージの階層キャッシュと`docker run`の簡単さが開発者に衝撃を与えた。"
        },
        {
          step: "STAGE 04 / 公開・波及",
          title: "社名変更とコンテナ標準規格化",
          body: "数ヶ月で社名自体をDockerに変更。貨物コンテナが海運物流を標準化したように、ソフトウェアの梱包と配布の形式を世界標準（OCI）へと統一した。"
        }
      ],
      before: "「開発者のPCでは動くのに本番サーバではライブラリ差分で落ちる」環境構築地獄が日常だった。",
      after: "Dockerfile1枚で誰のPCでもクラウドでも寸分違わず同じ実行環境を数秒で再現可能に。",
      artifactLabel: "Dockerがもたらした物流コンテナ型ワークフロー",
      artifactCode: "docker build -t my-app:1.0 .\ndocker run -p 8080:8080 my-app:1.0  # どのOSでも同一環境で起動",
      lesson: "教訓：既にある低レベル技術でも『開発者体験（DX）』を圧倒的にシンプルに再設計すると革命になる。"
    },
    {
      id: "react-story",
      name: "React",
      year: "2011–2015",
      origin: "Facebook（現Meta）",
      creator: "ジョーダン・ウォーク",
      tagline: "公開直後は『HTMLとJSを混ぜるなんて邪道』と酷評。それでも現場を制したUI革命。",
      stages: [
        {
          step: "STAGE 01 / 発端・制約",
          title: "広告管理画面と未読バッジの同期バグ地獄",
          body: "FacebookのWebアプリが巨大化する中、「メッセージを読んだのにヘッダーの未読件数が消えない」といった双方向データバインディングの不整合バグが多発していた。"
        },
        {
          step: "STAGE 02 / 試作・失敗",
          title: "プロトタイプ『FaxJS』とJSConfでの冷ややかな反応",
          body: "ウォークは「状態が変わったら画面全体を再描画する」という乱暴に見えるアイデアをVirtual DOMで高速化。2013年5月に公開したが、JSX記法は『関心の分離に反する』と批判を浴びた。"
        },
        {
          step: "STAGE 03 / 突破口",
          title: "「5分だけ試してみて」— コンポーネント思考の勝利",
          body: "実際に触った開発者たちは、HTML/CSS/JSを技術別ではなく『UI部品（コンポーネント）』単位でまとめる方が圧倒的にバグが減ることに気づき、評価が一変した。"
        },
        {
          step: "STAGE 04 / 公開・波及",
          title: "Hooks・Next.js・モバイルUIへの波及",
          body: "React NativeやHooksの登場で勢いが加速し、AppleのSwiftUIやGoogleのJetpack Composeにも影響を与える現代UI設計の王道となった。"
        }
      ],
      before: "DOMのどこを書き換えるかを手続き的に追いかけ続け、画面が複雑になるほど状態不整合が頻発した。",
      after: "UIを『状態の関数』として宣言し、再利用可能なコンポーネントの組み合わせで大規模画面を安全に構築。",
      artifactLabel: "Reactの宣言的コンポーネント表現",
      artifactCode: "function Counter({ count, onAdd }) {\n  return <button onClick={onAdd}>来客数: {count}</button>;\n}",
      lesson: "教訓：業界の常識（タブー）に反する設計でも、現場の最も厄介な痛みを本当に解決するなら最終的に勝つ。"
    },
    {
      id: "vscode-story",
      name: "Visual Studio Code",
      year: "2011–2016",
      origin: "Microsoft（スイス・チューリッヒ拠点中心）",
      creator: "エーリヒ・ガンマ / チーム",
      tagline: "ブラウザ版エディタの実験『Monaco』が、デスクトップ開発環境の王者になるまで。",
      stages: [
        {
          step: "STAGE 01 / 発端・制約",
          title: "重厚なIDEと軽量エディタの二極化",
          body: "デザインパターンで名高いエーリヒ・ガンマがMicrosoftへ移籍し、ブラウザ上で動く高機能コードエディタ『Monaco』をTypeScriptで開発していた。"
        },
        {
          step: "STAGE 02 / 試作・失敗",
          title: "Webエディタだけでは開発者は移行しない",
          body: "当時のWebブラウザ版だけではローカルファイル操作や高速デバッグに限界があり、クロスプラットフォームで動くデスクトップ版の需要が鮮明になった。"
        },
        {
          step: "STAGE 03 / 突破口",
          title: "Electron採用・OSS化・LSP標準規格の発明",
          body: "2015年に無料・クロスプラットフォームで公開し、同年OSS化。さらに各言語の補完を共通プロトコルで繋ぐ『LSP』を提唱したことで、コミュニティ製拡張機能が爆発的に充実した。"
        },
        {
          step: "STAGE 04 / 公開・波及",
          title: "世界中のエンジニアの標準作業台へ",
          body: "起動の軽さ・Git統合・Remote SSH開発・AI補完統合まで備え、言語やOSの垣根を超えて7割以上の開発者が使うエディタとなった。"
        }
      ],
      before: "Windows専用・Java専用などOSと言語ごとに重いIDEを切り替え、チーム内で環境がバラバラだった。",
      after: "Mac/Win/Linuxすべてで軽量に動き、LSPと拡張機能でどんな言語も統一操作できる万能エディタへ。",
      artifactLabel: "LSP（Language Server Protocol）が解決した M×N 問題",
      artifactCode: "従来: M個のエディタ × N個の言語 = M×N個の個別プラグインが必要\nLSP : M個のエディタ ＋ N個の言語サーバ = M＋N個で全対応！",
      lesson: "教訓：製品単体の機能競争ではなく『プロトコル標準化』でエコシステム全体を引き上げると圧倒的優位が生まれる。"
    },
    {
      id: "chatgpt-story",
      name: "ChatGPT & 生成AI",
      year: "2017–2026",
      origin: "Google論文(2017) → OpenAI研究プレビュー(2022) → 全世界へ",
      creator: "Transformer論文著者陣 / OpenAI / 現代AI研究コミュニティ",
      tagline: "翻訳研究の論文から生まれたTransformerが、チャットUIとの出会いで社会を変えた。",
      stages: [
        {
          step: "STAGE 01 / 発端・制約",
          title: "翻訳モデルの高速化研究とスケーリング則の発見",
          body: "2017年にGoogleが発表したTransformerは当初『機械翻訳』が主眼だった。しかしOpenAIは「デコーダ型モデルを巨大化すると、教えていないタスクまで解ける」現象に着目した。"
        },
        {
          step: "STAGE 02 / 試作・失敗",
          title: "GPT-3の衝撃と「使いにくさ」の壁",
          body: "2020年のGPT-3は驚くべき文章生成力を見せたが、意図しない続きを出力したり事実を捏造したりするため、プロンプト職人にしか扱えない実験ツールに留まっていた。"
        },
        {
          step: "STAGE 03 / 突破口",
          title: "RLHFによる対話調整と『ChatGPT』の緊急公開",
          body: "人間の評価で「役立つ・誠実・安全な対話」を学習させるInstructGPT/RLHF技術を磨き、2022年11月30日に『研究プレビュー』として無料チャット画面を公開。社内予想を遥かに超える反響が起きた。"
        },
        {
          step: "STAGE 04 / 公開・波及",
          title: "マルチモーダル・推論・自律エージェント時代へ",
          body: "Gemini、Claude、Llamaなど多様なフロンティアモデルが競い合い、文章相談から画像・動画生成、さらにはコード記述と検証まで自律遂行するAIエージェント時代へ突入した。"
        }
      ],
      before: "AIは『画像分類』『翻訳』『推薦』など単一タスクごとに専用モデルを学習させる専門家向け技術だった。",
      after: "自然言語で話しかけるだけで調査・企画・執筆・プログラミング・ツール操作まで担う汎用知能基盤へ。",
      artifactLabel: "言語モデルからエージェントへの進化ループ",
      artifactCode: "Prompt → Reasoning(思考) → Tool Call(検索/コード実行) → Observation → Answer",
      lesson: "教訓：技術そのものが完成していても『人間が迷わず使えるインターフェース』が見つかった瞬間に世界が変わる。"
    }
  ],

  languageFamilies: [
    {
      kicker: "SYSTEMS & COMPILED",
      title: "システム・静的型言語の系譜",
      langs: [
        { name: "Fortran", year: "1957", note: "世界初の実用高級言語。数式表現と最適化コンパイラの原点。" },
        { name: "C", year: "1972", note: "UNIX移植のために誕生。ポインタと構造体でハードに迫る。" },
        { name: "C++", year: "1983", note: "Cにクラスとジェネリクスを加え、ゲーム・OS・ブラウザを牽引。" },
        { name: "Java / C#", year: "1995 / 2000", note: "仮想マシン＋GCで大規模企業システムと安全性・生産性を両立。" },
        { name: "Go", year: "2009", note: "Googleがシンプルさとgoroutineによる並行処理・高速ビルドを追求。" },
        { name: "Rust", year: "2015", note: "所有権システムによりGCなしでメモリ安全とC++級速度を実現。" }
      ]
    },
    {
      kicker: "DYNAMIC & SCRIPTING",
      title: "スクリプト・Web・AI言語の系譜",
      langs: [
        { name: "Lisp", year: "1958", note: "関数型・再帰・GC・REPLの源流。動的言語の思想的祖先。" },
        { name: "Smalltalk", year: "1972", note: "純粋オブジェクト指向と統合開発環境（IDE）の原型を提示。" },
        { name: "Python", year: "1991", note: "読みやすい構文とC拡張連携で、自動化から現代AI開発の主役へ。" },
        { name: "Ruby", year: "1995", note: "まつもとゆきひろ作。「プログラマの楽しさ」とRailsでWeb開発を変革。" },
        { name: "JavaScript", year: "1995", note: "ブラウザ唯一の標準言語として進化し、フロント・サーバ双方へ拡大。" },
        { name: "TypeScript", year: "2012", note: "JSへ静的型システムを導入し、大規模Webアプリの標準言語へ。" }
      ]
    },
    {
      kicker: "DECLARATIVE & DATA",
      title: "宣言型・データ・並列の系譜",
      langs: [
        { name: "SQL", year: "1974", note: "「どう取るか」ではなく「何が欲しいか」を宣言するDB標準言語。" },
        { name: "HTML / CSS", year: "1991 / 1996", note: "文書構造と視覚表現を分離し、Webの表現力とアクセシビリティを確立。" },
        { name: "Haskell", year: "1990", note: "純粋関数型と強力な型推論で、RustやSwift等の現代型設計へ影響。" },
        { name: "CUDA", year: "2007", note: "GPUを汎用並列計算機（GPGPU）へ解放し、深層学習の爆発を支えた。" },
        { name: "Swift / Kotlin", year: "2014 / 2011", note: "Null安全と簡潔な構文でiOS/Androidアプリ開発の品質を底上げ。" },
        { name: "Natural Prompt", year: "2022–2026", note: "仕様や意図を自然言語で記述し、AIエージェントと協働してコード生成。" }
      ]
    }
  ],

  codeLab: {
    tasks: [
      { id: "hello", label: "Hello, World!（出力の原点）" },
      { id: "fib", label: "フィボナッチ計算（関数と型）" },
      { id: "async", label: "並列・非同期処理（現代の要）" }
    ],
    languages: [
      {
        id: "fortran",
        label: "Fortran (1957)",
        era: "1957 / メインフレーム時代",
        philosophy: {
          hello: "パンチカードの桁位置（1〜6桁目がラベル・7桁目から命令）という物理制約が構文に色濃く刻まれていました。",
          fib: "手続きと数値計算の効率を最優先。現代のように再帰より反復ループと配列演算で高速実行する文化が育ちました。",
          async: "当時は1CPU上の逐次実行が前提。のちにスパコン向けにOpenMPやMPIによる並列計算へ拡張されました。"
        },
        code: {
          hello: "      PROGRAM HELLO\n      PRINT *, 'HELLO, WORLD!'\n      END",
          fib: "      INTEGER FUNCTION FIB(N)\n      INTEGER N, A, B, TMP, I\n      A = 0\n      B = 1\n      DO 10 I = 1, N\n        TMP = A + B\n        A = B\n        B = TMP\n10    CONTINUE\n      FIB = A\n      END",
          async: "! 現代Fortran + OpenMP による並列ループ\n!$OMP PARALLEL DO\n      DO I = 1, 1000\n        RESULT(I) = WORK(I)\n      END DO\n!$OMP END PARALLEL DO"
        }
      },
      {
        id: "c",
        label: "C言語 (1972)",
        era: "1972 / UNIX誕生時代",
        philosophy: {
          hello: "カーニハン＆リッチーの教科書『プログラミング言語C』によって『Hello, World!』が世界中の定番儀式になりました。",
          fib: "ハードウェアに近い整数型と明示的な関数定義。メモリも制御も開発者がすべて把握する『信頼の哲学』です。",
          async: "言語標準は最小限に留め、POSIXスレッド（pthread）などOSのAPIを直接叩くことで極限の性能を引き出します。"
        },
        code: {
          hello: "#include <stdio.h>\n\nint main(void) {\n  printf(\"hello, world\\n\");\n  return 0;\n}",
          fib: "long fib(int n) {\n  long a = 0, b = 1;\n  for (int i = 0; i < n; i++) {\n    long next = a + b;\n    a = b;\n    b = next;\n  }\n  return a;\n}",
          async: "#include <pthread.h>\n\nvoid* worker(void* arg) {\n  /* OSスレッド上で並列実行 */\n  return NULL;\n}\n// pthread_create(&tid, NULL, worker, NULL);"
        }
      },
      {
        id: "python",
        label: "Python (1991)",
        era: "1991 / スクリプト＆AI時代",
        philosophy: {
          hello: "型宣言もmain関数も不要。1行で意図を表現できる圧倒的な敷居の低さが、初学者と研究者を惹きつけました。",
          fib: "タプルアンパック（a, b = b, a + b）のように、数学的な思考をそのまま読みやすいコードへ落とせます。",
          async: "asyncioによるコルーチンでネットワークI/Oを軽快にさばき、重い計算はC/GPUライブラリへ委譲します。"
        },
        code: {
          hello: "print(\"Hello, World!\")",
          fib: "def fib(n: int) -> int:\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a",
          async: "import asyncio\n\nasync def fetch_all(urls):\n    tasks = [fetch(u) for u in urls]\n    return await asyncio.gather(*tasks)"
        }
      },
      {
        id: "ts",
        label: "TypeScript (2012+)",
        era: "2012–2026 / モダンWeb時代",
        philosophy: {
          hello: "JavaScriptの軽快さを残しつつ、エディタ上で即座に型エラーを教えてくれる開発者体験（DX）を重視しています。",
          fib: "引数と戻り値に型注釈を付けることで、チーム開発でも関数仕様がドキュメントのように明確になります。",
          async: "ブラウザやNode.jsのイベントループ上で、Promiseとasync/awaitにより複雑な非同期通信を直感的に記述します。"
        },
        code: {
          hello: "const message: string = \"Hello, World!\";\nconsole.log(message);",
          fib: "function fib(n: number): number {\n  let [a, b] = [0, 1];\n  for (let i = 0; i < n; i++) {\n    [a, b] = [b, a + b];\n  }\n  return a;\n}",
          async: "async function loadAll(urls: string[]): Promise<Response[]> {\n  return Promise.all(urls.map((url) => fetch(url)));\n}"
        }
      },
      {
        id: "go",
        label: "Go (2009)",
        era: "2009 / クラウド・インフラ時代",
        philosophy: {
          hello: "C言語やUNIXの系譜（ケン・トンプソンも参加）を受け継ぎ、言語仕様を意図的に小さく保ち高速コンパイルを実現。",
          fib: "誰が書いても同じスタイルになるようフォーマット（gofmt）まで標準化。大規模インフラ開発の保守性を高めました。",
          async: "『メモリ共有で通信するな、通信でメモリを共有せよ』— 軽量なgoroutineとchannelで並列処理を標準装備。"
        },
        code: {
          hello: "package main\nimport \"fmt\"\n\nfunc main() {\n  fmt.Println(\"Hello, World!\")\n}",
          fib: "func fib(n int) int {\n  a, b := 0, 1\n  for i := 0; i < n; i++ {\n    a, b = b, a+b\n  }\n  return a\n}",
          async: "ch := make(chan string)\ngo func() {\n  ch <- \"done\"\n}()\nfmt.Println(<-ch)"
        }
      },
      {
        id: "rust",
        label: "Rust (2015)",
        era: "2015–2026 / 安全システム時代",
        philosophy: {
          hello: "println! の『!』はマクロの印。コンパイル時に書式文字列の整合性まで厳格に検証します。",
          fib: "不変（immutable）がデフォルト。変更する変数には明示的に mut を書くことで意図しない副作用を防ぎます。",
          async: "『恐れなき並行性（Fearless Concurrency）』— データ競合が起きるコードはそもそもコンパイルを通しません。"
        },
        code: {
          hello: "fn main() {\n    println!(\"Hello, World!\");\n}",
          fib: "fn fib(n: u32) -> u64 {\n    let (mut a, mut b) = (0u64, 1u64);\n    for _ in 0..n {\n        (a, b) = (b, a + b);\n    }\n    a\n}",
          async: "use std::thread;\n\nlet handle = thread::spawn(|| {\n    \"thread-safe work\"\n});\nprintln!(\"{}\", handle.join().unwrap());"
        }
      }
    ]
  },

  techStrata: [
    {
      depth: "L7",
      name: "AI・アプリ体験層",
      years: "2013–2026",
      kicker: "LAYER 07 — USER & INTELLIGENCE",
      title: "宣言的UI・生成AI・プロダクトデザイン",
      body: "いま目の前の画面で起きているボタン操作や検索、AIによる要約・コード補完は、190年の技術史の最上層に乗っています。Reactなどの宣言的UIとTransformerベースのLLMが、複雑な下位レイヤーを人間の自然な言葉と操作へ翻訳します。",
      roots: "Xerox Alto (1973) / Macintosh (1984) / React (2013) / Transformer (2017)",
      role: "ユーザーの意図を汲み取り、迷わず使えるインターフェースと知的な応答を提供する。"
    },
    {
      depth: "L6",
      name: "Webブラウザ＆JS実行エンジン層",
      years: "1991–2026",
      kicker: "LAYER 06 — BROWSER & RUNTIME",
      title: "HTML / CSS / JavaScript & WebAssembly",
      body: "リンクを1回タップするだけで、ブラウザはHTMLをDOM木へ解析し、CSSでレイアウト計算し、V8などのJITエンジンでJavaScriptをネイティブ並みの機械語へ即座に変換して実行しています。",
      roots: "World Wide Web (1991) / JavaScript (1995) / Chrome V8 (2008)",
      role: "OSや端末の違いを吸収し、インストール不要で安全なアプリ実行環境を提供する。"
    },
    {
      depth: "L5",
      name: "クラウド・コンテナ＆データベース層",
      years: "1970–2026",
      kicker: "LAYER 05 — CLOUD & DATA",
      title: "AWS / Docker / Kubernetes / RDB & CDN",
      body: "あなたがリクエストを送った瞬間、世界中のエッジサーバ（CDN）やクラウド上のコンテナ群が応答し、必要に応じてSQLデータベースや分散キャッシュから正確なデータをミリ秒単位で返します。",
      roots: "RDB理論 (1970) / AWS (2006) / Docker (2013) / Kubernetes (2014)",
      role: "数億人の同時アクセスに耐え、障害時も止まらずデータを安全に保管・配信する。"
    },
    {
      depth: "L4",
      name: "インターネット通信プロトコル層",
      years: "1948–2026",
      kicker: "LAYER 04 — NETWORKING",
      title: "HTTPS (TLS暗号化) / HTTP / TCP / IP / DNS",
      body: "ページのデータは小さなパケットへ分割され、TLSで暗号化されたうえで、海底光ケーブルやWi-Fi/5Gを何十台ものルータ経由で旅し、欠けたパケットを自動再送してあなたの端末で完璧に組み上がります。",
      roots: "シャノン情報理論 (1948) / ARPANET (1969) / TCP/IP (1974–1983)",
      role: "地球の裏側のサーバまで、改ざん・盗聴を防ぎながら確実にデータを届ける。"
    },
    {
      depth: "L3",
      name: "OSカーネル＆システム言語層",
      years: "1969–2026",
      kicker: "LAYER 03 — OPERATING SYSTEM",
      title: "UNIX系カーネル（Linux / macOS / iOS / Android）＆ Windows",
      body: "あなたのスマホも、Webページを配信しているGitHub Pagesのサーバも、裏側ではOSカーネルがメモリ保護・プロセス切替・ファイル入出力・ネットワーク制御を1秒間に何千回も調停しています。",
      roots: "UNIX (1969) / C言語 (1972) / Linux (1991) / Rust (2015)",
      role: "複数アプリが互いを壊さず安全にCPU・メモリ・画面を共有できるよう統制する。"
    },
    {
      depth: "L2",
      name: "CPUアーキテクチャ＆機械語層",
      years: "1936–2026",
      kicker: "LAYER 02 — INSTRUCTION SET & SILICON",
      title: "ノイマン型設計・ARM / x86-64・GPU並列演算",
      body: "高級言語で書いたコードも最終的には0と1の命令列（機械語）になり、CPU内部のパイプラインや分岐予測、キャッシュメモリを通って毎秒数十億サイクルで処理されます。AI推論ではGPUの行列演算器が活躍します。",
      roots: "チューリングマシン (1936) / ノイマン型 (1945) / Intel 4004 (1971)",
      role: "プログラムの命令を物理的な電気信号の論理演算へと変換して高速実行する。"
    },
    {
      depth: "L1",
      name: "半導体物理・トランジスタ層",
      years: "1837–1958",
      kicker: "LAYER 01 — PHYSICS & TRANSISTORS",
      title: "シリコンウェハ上の数百億個のナノスケールスイッチ",
      body: "すべてを支える最深部。爪先ほどのシリコンチップ上に刻まれた数百億個のトランジスタが、電圧のON/OFFで『0と1』を切り替えます。1947年のベル研究所の1つの素子から始まった奇跡の集積です。",
      roots: "解析機関 (1837) / トランジスタ (1947) / 集積回路 (1958)",
      role: "電気のオン・オフという物理現象によって、あらゆる論理と情報表現の土台を支える。"
    }
  ],

  quizQuestions: [
    {
      q: "1969年、ベル研究所のケン・トンプソンが余っていたミニコン『PDP-7』上でUNIXを作り始める直接のきっかけになった自作プログラムは何だったでしょう？",
      options: [
        "太陽系を航行するゲーム『Space Travel』",
        "世界初の表計算ソフト",
        "電話料金の自動請求バッチ",
        "チェス対戦AIプログラム"
      ],
      answer: 0,
      explain: "Multics計画からベル研が撤退したことで『Space Travel』を動かす環境を失い、倉庫のPDP-7へ移植する過程でUNIXが生まれました。"
    },
    {
      q: "1971年に登場した世界初の商用マイクロプロセッサ『Intel 4004』は、もともとどの国のどんな企業からの依頼がきっかけで誕生したでしょう？",
      options: [
        "米国の宇宙開発機関（NASA）",
        "日本の電卓メーカー（ビジコン社）",
        "英国の銀行システム会社",
        "スイスの時計メーカー"
      ],
      answer: 1,
      explain: "日本のビジコン社が新型電卓向けにチップを依頼し、嶋正利やテッド・ホフ、フェデリコ・ファジンらの協働により汎用1チップCPU『4004』が完成しました。"
    },
    {
      q: "1989年、ティム・バーナーズ＝リーがCERNでWorld Wide Webの提案書を提出した際、上司が表紙に書き込んだ有名なコメントはどれでしょう？",
      options: [
        "Too expensive, rejected（高すぎる、却下）",
        "Vague, but exciting（曖昧だが面白い）",
        "Ship it tomorrow（明日リリースせよ）",
        "Patent this immediately（すぐ特許を取れ）"
      ],
      answer: 1,
      explain: "上司マイク・センダルが「Vague, but exciting」と記して開発を後押しし、のちにCERNが技術を無償公開したことでWebは世界へ広がりました。"
    },
    {
      q: "1995年、Netscapeのブレンダン・アイクが『JavaScript』の最初のプロトタイプを作り上げるのに与えられた開発期間は約どれくらいだったでしょう？",
      options: [
        "約10日間",
        "約6ヶ月間",
        "約2年間",
        "約5年間"
      ],
      answer: 0,
      explain: "Netscape Navigator 2.0のリリース締切に間に合わせるため、わずか約10日間で最初の試作（当時の仮称Mocha）が書かれました。"
    },
    {
      q: "2005年、リーナス・トーバルズがバージョン管理システム『Git』を急遽自作した直接の理由は何でしょう？",
      options: [
        "GitHubという会社を起業するため",
        "Linux開発で使っていた商用ツールBitKeeperの無償利用が終了したため",
        "C言語のコンパイラを書き直すため",
        "Windows 95上でLinuxを動かすため"
      ],
      answer: 1,
      explain: "BitKeeperのライセンス問題で無償利用が停止され、高速かつ安全に分散開発できる代替ツールとしてわずか約2週間で初期版が書かれました。"
    },
    {
      q: "1973年にゼロックスのパロアルト研究所（PARC）で試作され、ビットマップ画面・マウス・GUI・イーサネットを備えて後のMacintoshやWindowsに決定的影響を与えたマシンは？",
      options: [
        "ENIAC",
        "Xerox Alto",
        "IBM System/360",
        "Altair 8800"
      ],
      answer: 1,
      explain: "Xerox Altoは現代パーソナルコンピュータのほぼすべての要素を1973年時点で先取りしており、スティーブ・ジョブズらがPARC見学で強い衝撃を受けました。"
    },
    {
      q: "1969年10月29日、インターネットの祖先『ARPANET』でUCLAからSRIへ世界初のメッセージ送信を試みた際、最初に届いた（そして直後にクラッシュした）文字列は何でしょう？",
      options: [
        "HELLO",
        "LO（LOGINの途中）",
        "PING",
        "OK"
      ],
      answer: 1,
      explain: "『LOGIN』と打つ予定が「L」「O」の2文字を送ったところで受信側システムがクラッシュ。約1時間後に復旧し、無事にLOGIN送信に成功しました。"
    },
    {
      q: "2006年に一般公開され、クラウドコンピューティング時代を切り拓いた『AWS』の源流となった取り組みはどれでしょう？",
      options: [
        "大学のスーパーコンピュータの空き時間貸し出し",
        "急成長するAmazon社内のバラバラなシステムを共通API基盤へ刷新したこと",
        "ゲーム機のGPUをネットワーク接続する実験",
        "電話会社の交換機ソフトウェアの外販"
      ],
      answer: 1,
      explain: "Amazon社内の開発速度を上げるために整備した共通ストレージ・計算インフラを外部へ開放したことがS3・EC2（AWS）の始まりでした。"
    },
    {
      q: "2012年の画像認識コンペ（ImageNet）で圧勝し、GPUを用いたディープラーニング革命の火付け役となったモデルはどれでしょう？",
      options: [
        "AlexNet",
        "VisiCalc",
        "PageRank",
        "Smalltalk"
      ],
      answer: 0,
      explain: "ヒントン研究室のAlexNetがコンシューマー向けGPU2枚で深層畳み込みネットワークを学習させ、従来手法に10ポイント以上の大差で勝利しました。"
    },
    {
      q: "2015年に1.0がリリースされ、ガベージコレクションを使わずに『所有権・借用チェック』でコンパイル時にメモリ安全性を保証するシステムプログラミング言語はどれでしょう？",
      options: [
        "Python",
        "PHP",
        "Rust",
        "COBOL"
      ],
      answer: 2,
      explain: "Rustはボローチェッカーによってコンパイル時にメモリ安全性とデータ競合防止を検証し、C/C++並みの性能と安全性を両立しました。"
    },
    {
      q: "2017年にGoogleの研究者らが発表した論文『Attention Is All You Need』で提案され、GPT・Gemini・Claudeなど現代の生成AIすべての基盤となったアーキテクチャは？",
      options: [
        "Von Neumann Bus",
        "Transformer",
        "MapReduce",
        "Virtual DOM"
      ],
      answer: 1,
      explain: "TransformerはRNNの逐次処理を排し、Self-Attention機構だけで並列学習を可能にしたことで、大規模言語モデル（LLM）のスケーリング革命をもたらしました。"
    },
    {
      q: "2013年、もともと苦戦していたPaaS企業『dotCloud』が社内管理ツールをオープンソース公開したことから一躍世界標準となったコンテナ技術はどれでしょう？",
      options: [
        "Docker",
        "Fortran",
        "Ethernet",
        "SQL"
      ],
      answer: 0,
      explain: "Linux既存のコンテナ機能を誰でも数コマンドで扱える体験にパッケージ化したDockerが爆発的に普及し、のちに社名自体もDockerへ変更されました。"
    }
  ]
};
