// 五十音（平假名、片假名）學習頁，網址 #course/kana，從日文課程列表進入。
// 內容固定、不呼叫 API，離線也能用。片假名由平假名換算（Unicode 差 0x60），字源與例字分開寫。
// 測驗設定（字種、範圍）存在 localStorage 的 kanaQuiz。

// 每一行：[名稱, 假名（空格分隔，・是空格位）, 拼音]
const SEION = [
  ["あ行", "あ い う え お", "a i u e o"],
  ["か行", "か き く け こ", "ka ki ku ke ko"],
  ["さ行", "さ し す せ そ", "sa shi su se so"],
  ["た行", "た ち つ て と", "ta chi tsu te to"],
  ["な行", "な に ぬ ね の", "na ni nu ne no"],
  ["は行", "は ひ ふ へ ほ", "ha hi fu he ho"],
  ["ま行", "ま み む め も", "ma mi mu me mo"],
  ["や行", "や ・ ゆ ・ よ", "ya - yu - yo"],
  ["ら行", "ら り る れ ろ", "ra ri ru re ro"],
  ["わ行", "わ ・ ・ ・ を", "wa - - - o"],
  ["ん", "ん", "n"],
];
const DAKUON = [
  ["が行", "が ぎ ぐ げ ご", "ga gi gu ge go"],
  ["ざ行", "ざ じ ず ぜ ぞ", "za ji zu ze zo"],
  ["だ行", "だ ぢ づ で ど", "da ji zu de do"],
  ["ば行", "ば び ぶ べ ぼ", "ba bi bu be bo"],
  ["ぱ行", "ぱ ぴ ぷ ぺ ぽ", "pa pi pu pe po"],
];
const YOON = [
  ["き", "きゃ きゅ きょ", "kya kyu kyo"],
  ["し", "しゃ しゅ しょ", "sha shu sho"],
  ["ち", "ちゃ ちゅ ちょ", "cha chu cho"],
  ["に", "にゃ にゅ にょ", "nya nyu nyo"],
  ["ひ", "ひゃ ひゅ ひょ", "hya hyu hyo"],
  ["み", "みゃ みゅ みょ", "mya myu myo"],
  ["り", "りゃ りゅ りょ", "rya ryu ryo"],
  ["ぎ", "ぎゃ ぎゅ ぎょ", "gya gyu gyo"],
  ["じ", "じゃ じゅ じょ", "ja ju jo"],
  ["び", "びゃ びゅ びょ", "bya byu byo"],
  ["ぴ", "ぴゃ ぴゅ ぴょ", "pya pyu pyo"],
];
// 片假名專用：外來語的特別組合（已經是片假名，不換算）
const GAIRAI = [
  ["ファ", "ファ フィ フェ フォ", "fa fi fe fo"],
  ["ティ", "ティ ディ デュ", "ti di dyu"],
  ["シェ", "シェ ジェ チェ", "she je che"],
  ["ウィ", "ウィ ウェ ウォ", "wi we wo"],
];

// 清音的字源與例字：[平假名字源, 例字, 拼音, 意思, 片假名字源, 例字, 拼音, 意思]
const INFO = {
  あ: ["安", "あめ", "ame", "雨", "阿", "アイス", "aisu", "冰淇淋"],
  い: ["以", "いぬ", "inu", "狗", "伊", "イヤホン", "iyahon", "耳機"],
  う: ["宇", "うみ", "umi", "海", "宇", "ウイスキー", "uisukī", "威士忌"],
  え: ["衣", "えき", "eki", "車站", "江", "エアコン", "eakon", "冷氣"],
  お: ["於", "おちゃ", "ocha", "茶", "於", "オレンジ", "orenji", "柳橙"],
  か: ["加", "かさ", "kasa", "雨傘", "加", "カメラ", "kamera", "相機"],
  き: ["幾", "きっぷ", "kippu", "車票", "幾", "キッチン", "kitchin", "廚房"],
  く: ["久", "くるま", "kuruma", "車子", "久", "クッキー", "kukkī", "餅乾"],
  け: ["計", "けいたい", "keitai", "手機", "介", "ケーキ", "kēki", "蛋糕"],
  こ: ["己", "こども", "kodomo", "小孩", "己", "コーヒー", "kōhī", "咖啡"],
  さ: ["左", "さかな", "sakana", "魚", "散", "サラダ", "sarada", "沙拉"],
  し: ["之", "しお", "shio", "鹽", "之", "シール", "shīru", "貼紙"],
  す: ["寸", "すし", "sushi", "壽司", "須", "スマホ", "sumaho", "智慧型手機"],
  せ: ["世", "せんせい", "sensei", "老師", "世", "セーター", "sētā", "毛衣"],
  そ: ["曽", "そら", "sora", "天空", "曽", "ソファ", "sofa", "沙發"],
  た: ["太", "たまご", "tamago", "蛋", "多", "タクシー", "takushī", "計程車"],
  ち: ["知", "ちず", "chizu", "地圖", "千", "チーズ", "chīzu", "起司"],
  つ: ["川", "つくえ", "tsukue", "桌子", "川", "ツアー", "tsuā", "旅行團"],
  て: ["天", "て", "te", "手", "天", "テレビ", "terebi", "電視"],
  と: ["止", "とり", "tori", "鳥", "止", "トイレ", "toire", "廁所"],
  な: ["奈", "なつ", "natsu", "夏天", "奈", "ナイフ", "naifu", "刀子"],
  に: ["仁", "にく", "niku", "肉", "仁", "テニス", "tenisu", "網球"],
  ぬ: ["奴", "ぬいぐるみ", "nuigurumi", "布偶", "奴", "カップヌードル", "kappu nūdoru", "杯麵"],
  ね: ["祢", "ねこ", "neko", "貓", "祢", "ネクタイ", "nekutai", "領帶"],
  の: ["乃", "のみもの", "nomimono", "飲料", "乃", "ノート", "nōto", "筆記本"],
  は: ["波", "はな", "hana", "花", "八", "ハンバーガー", "hanbāgā", "漢堡"],
  ひ: ["比", "ひと", "hito", "人", "比", "ヒーター", "hītā", "暖氣"],
  ふ: ["不", "ふゆ", "fuyu", "冬天", "不", "フルーツ", "furūtsu", "水果"],
  へ: ["部", "へや", "heya", "房間", "部", "ヘルメット", "herumetto", "安全帽"],
  ほ: ["保", "ほん", "hon", "書", "保", "ホテル", "hoteru", "飯店"],
  ま: ["末", "まど", "mado", "窗戶", "末", "マスク", "masuku", "口罩"],
  み: ["美", "みず", "mizu", "水", "三", "ミルク", "miruku", "牛奶"],
  む: ["武", "むし", "mushi", "蟲", "牟", "ゲーム", "gēmu", "遊戲"],
  め: ["女", "め", "me", "眼睛", "女", "メニュー", "menyū", "菜單"],
  も: ["毛", "もも", "momo", "桃子", "毛", "モデル", "moderu", "模特兒"],
  や: ["也", "やま", "yama", "山", "也", "タイヤ", "taiya", "輪胎"],
  ゆ: ["由", "ゆき", "yuki", "雪", "由", "ユニフォーム", "yunifōmu", "制服"],
  よ: ["与", "よる", "yoru", "晚上", "与", "ヨーグルト", "yōguruto", "優格"],
  ら: ["良", "らいねん", "rainen", "明年", "良", "ラーメン", "rāmen", "拉麵"],
  り: ["利", "りんご", "ringo", "蘋果", "利", "リモコン", "rimokon", "遙控器"],
  る: ["留", "るす", "rusu", "不在家", "流", "ルール", "rūru", "規則"],
  れ: ["礼", "れいぞうこ", "reizōko", "冰箱", "礼", "レストラン", "resutoran", "餐廳"],
  ろ: ["呂", "ろく", "roku", "六", "呂", "ロボット", "robotto", "機器人"],
  わ: ["和", "わたし", "watashi", "我", "和", "ワイン", "wain", "葡萄酒"],
  を: ["遠", "ほんをよむ", "hon o yomu", "看書", "乎", "", "", ""],
  ん: ["无", "みかん", "mikan", "橘子", "尓", "パン", "pan", "麵包"],
};
const NOTE = {
  を: "只當助詞用（「把…」），念 o，跟 お 同音。片假名 ヲ 幾乎用不到。",
  ん: "不會出現在字首。在 m、b、p 前面念起來像 m，但拼音照寫 n。",
  は: "當助詞「…呢／是…」時念 wa，例如 わたしは watashi wa。",
  へ: "當助詞「往…」時念 e，例如 にほんへ Nihon e。",
  ふ: "嘴唇不要碰在一起，介於 fu 和 hu 之間。",
  つ: "像中文「ㄘ」加 u，不是「ㄗ」。",
  ら: "ら行像輕輕彈舌的 l，介於 r 和 l 之間。",
  ぢ: "跟 じ 同音，很少用。",
  づ: "跟 ず 同音，很少用。",
};

// 容易搞混的字：[字..., 怎麼分]
const CONFUSE = {
  h: [
    ["さ", "ち", "左右相反：さ 開口朝右下、ち 朝右"],
    ["ぬ", "め", "ぬ 的尾巴多一個圈"],
    ["ね", "れ", "わ", "看尾巴：ね 打圈、れ 往上翹、わ 圓弧收"],
    ["る", "ろ", "る 底下有圈，ろ 沒有"],
    ["は", "ほ", "ほ 右邊上面多一橫"],
    ["い", "り", "り 右邊那筆比較長"],
    ["あ", "お", "お 右上多一點，あ 中間有交叉"],
    ["き", "さ", "き 多一橫"],
  ],
  k: [
    ["シ", "ツ", "シ 兩點橫著排、最後一筆由下往上；ツ 兩點直著排、最後一筆由上往下"],
    ["ソ", "ン", "ソ 點在上面、最後一筆由上往下；ン 點在左邊、最後一筆由下往上"],
    ["ク", "タ", "ケ", "タ 中間多一點；ケ 右邊是一橫"],
    ["ウ", "ワ", "フ", "ウ 上面有一點；ワ 沒有點；フ 連左邊那豎也沒有"],
    ["ア", "マ", "ア 下面是一撇；マ 下面是一點"],
    ["コ", "ユ", "ユ 底下那橫會出頭"],
    ["チ", "テ", "チ 上面是一撇；テ 是一橫"],
    ["ノ", "メ", "メ 多一筆交叉"],
  ],
};

// 平假名的規則：[標題, 說明, [[例字, 拼音, 意思], ...]]
const RULES = [
  ["濁音、半濁音", "右上加兩點「゛」聲音變濁：か ka → が ga；は行加小圈「゜」變成 p：は ha → ぱ pa。", [["かぎ", "kagi", "鑰匙"], ["てんぷら", "tenpura", "天婦羅"]]],
  ["拗音", "い段的字＋小的 ゃ ゅ ょ，合成一個音：き＋ゃ → きゃ kya。小字要寫得比較小。", [["きょう", "kyō", "今天"], ["しゃしん", "shashin", "照片"]]],
  ["促音（小的 っ）", "停一拍再念下一個字，拼音把下一個子音寫兩次。", [["きって", "kitte", "郵票"], ["がっこう", "gakkō", "學校"]]],
  ["長音", "多一個母音就拉長一拍；おう、えい 通常念成 ō、ē（拼音寫 ō、ei）。片假名用「ー」表示拉長。", [["おかあさん", "okāsan", "媽媽"], ["ありがとう", "arigatō", "謝謝"], ["せんせい", "sensei", "老師"]]],
  ["助詞 は、へ、を", "當助詞時 は 念 wa、へ 念 e、を 念 o，字和發音不一樣。", [["わたしは", "watashi wa", "我（是）…"], ["にほんへいきます", "Nihon e ikimasu", "去日本"]]],
  ["ん 的念法", "念 n；在 m、b、p 前面像 m，在 k、g 前面像 ng，拼音一律寫 n。", [["しんぶん", "shinbun", "報紙"], ["さんぽ", "sanpo", "散步"], ["げんき", "genki", "有精神"]]],
];
const GAIRAI_EX = [["フォーク", "fōku", "叉子"], ["パーティー", "pātī", "派對"], ["シェア", "shea", "分享"], ["ウェブ", "webu", "網路"]];

const toKata = (s) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
const toHira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
const cellsOf = ([, k, r]) => k.split(" ").map((c, i) => (c === "・" ? null : { k: c, r: r.split(" ")[i] }));

// 測驗範圍：清音每一行各一組，加上濁音、拗音
const GROUPS = [
  ...SEION.map((row) => ({ id: row[0], rows: [row] })),
  { id: "濁音", rows: DAKUON },
  { id: "拗音", rows: YOON },
];
const QUIZ_N = 10;
const QUIZ_STORE = "kanaQuiz";
const loadSet = () => {
  try {
    const s = JSON.parse(localStorage.getItem(QUIZ_STORE) || "null");
    if (s && Array.isArray(s.groups)) return { script: s.script || "h", groups: new Set(s.groups) };
  } catch {}
  return { script: "h", groups: new Set(["あ行", "か行"]) };
};
const saveSet = (s) => { try { localStorage.setItem(QUIZ_STORE, JSON.stringify({ script: s.script, groups: [...s.groups] })); } catch {} };

const shuffle = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// ctx: { esc, ICON, speak(text), onBack() }
export function mountKana(container, ctx) {
  const { esc, ICON } = ctx;
  let tab = "h";            // h 平假名、k 片假名、q 測驗
  let masked = false;       // 遮住拼音：點一下才顯示
  const shown = new Set();  // 遮罩時已點開的字
  let sel = null;           // 選中的字（顯示在下方的說明卡）
  let set = loadSet();
  let quiz = null;          // { qs, picks: Map }

  const sayBtn = (t) => `<button type="button" class="say" title="發音" data-say="${esc(t)}">${ICON.play}</button>`;
  const conv = (s) => (tab === "k" ? toKata(s) : s);

  function gridHtml(rows, cols, { raw = false } = {}) {
    return `<div class="kgrid" style="--kcols:${cols}">${rows.map((row) => {
      const cells = cellsOf(row);
      const label = raw ? row[0] : conv(row[0]);
      return `<span class="krow">${esc(label)}</span>${cells.map((c) => {
        if (!c) return `<span class="kcell blank"></span>`;
        const k = raw ? c.k : conv(c.k);
        const hide = masked && !shown.has(k);
        return `<button class="kcell${sel === k ? " on" : ""}" data-kana="${esc(k)}" data-r="${esc(c.r)}">
          <b>${esc(k)}</b><small${hide ? ` class="hid"` : ""}>${esc(c.r)}</small></button>`;
      }).join("")}${cells.length < cols ? `<span class="kcell blank"></span>`.repeat(cols - cells.length) : ""}`;
    }).join("")}</div>`;
  }

  const exHtml = ([t, r, m]) => `<div class="kex">${sayBtn(t)}<b>${esc(t)}</b><span class="roman">${esc(r)}</span><span class="muted">${esc(m)}</span></div>`;

  function detailHtml() {
    if (!sel) return `<div class="kdetail muted">點一個字：聽發音、看字源和例字。</div>`;
    const h = toHira(sel), kata = /[ァ-ヶ]/.test(sel);
    const info = INFO[h];
    const cell = [...SEION, ...DAKUON, ...YOON, ...GAIRAI].flatMap(cellsOf).find((c) => c && (c.k === h || c.k === sel));
    const gairai = GAIRAI.some((row) => row[1].split(" ").includes(sel));
    const pair = gairai ? sel : kata ? h : toKata(h);
    let body = "";
    if (info) {
      const [origin, w, r, m] = kata ? info.slice(4) : info.slice(0, 4);
      body = `<div><span class="muted">字源</span> <b class="korigin">${esc(origin)}</b></div>${w ? exHtml([w, r, m]) : ""}`;
    }
    const note = NOTE[h];
    return `<div class="kdetail">
      <div class="kbig">${sayBtn(sel)}<b>${esc(sel)}</b><span class="roman">${esc(cell?.r || "")}</span>
        ${pair !== sel ? `<span class="muted">${kata ? "平假名" : "片假名"} ${esc(pair)}</span>` : ""}</div>
      ${body}${note ? `<div class="hlnote">${esc(note)}</div>` : ""}
    </div>`;
  }

  function confuseHtml() {
    return `<div class="kconf">${CONFUSE[tab].map((g) => {
      const chars = g.slice(0, -1);
      return `<div class="kconfi"><span class="kconfk">${chars.map((c) => `<button class="kmini" data-kana="${esc(c)}">${esc(c)}</button>`).join("")}</span><span>${esc(g.at(-1))}</span></div>`;
    }).join("")}</div>`;
  }

  function tablesHtml() {
    const hira = tab === "h";
    return `
      ${hira ? `<div class="cgoal">
        <div>日文有三種字：<b>平假名</b>（日文本身的字）、<b>片假名</b>（外來語、外國名字）、<b>漢字</b>。假名都是從漢字的草書或偏旁簡化來的，點字可以看字源，比硬背好記。</div>
        <div class="muted">建議：一天學兩行，學完就到「測驗」考自己；平假名熟了再學片假名（念法完全一樣）。</div>
      </div>` : `<div class="cgoal"><div>片假名和平假名<b>念法一樣</b>，只是寫法不同，主要用在外來語（コーヒー 咖啡）和外國名字。長音用「ー」表示。</div></div>`}
      <div class="dbar">
        <button data-act="mask" class="${masked ? "on" : ""}" title="先看字念念看，點一下才顯示拼音">遮住拼音</button>
      </div>
      <section class="lsec"><h3>清音 <small>46</small></h3>${gridHtml(SEION, 5)}</section>
      <section class="lsec"><h3>濁音・半濁音 <small>25</small></h3>${gridHtml(DAKUON, 5)}</section>
      <section class="lsec"><h3>拗音 <small>33</small></h3>${gridHtml(YOON, 3)}</section>
      ${hira ? "" : `<section class="lsec"><h3>外來語的特別組合</h3>
        <p class="muted lscene">日文原本沒有的音，用小的 ァ ィ ゥ ェ ォ 拼出來。</p>
        ${gridHtml(GAIRAI, 4, { raw: true })}
        <div class="kexs">${GAIRAI_EX.map(exHtml).join("")}</div></section>`}
      <section class="lsec"><h3>容易搞混的字</h3>${confuseHtml()}</section>
      ${hira ? `<section class="lsec"><h3>念法規則</h3>${RULES.map(([t, d, exs]) => `
        <div class="hl hlpat"><div class="cwords"><b>${esc(t)}</b><div class="hlnote">${esc(d)}</div>
          <div class="kexs">${exs.map(exHtml).join("")}</div></div></div>`).join("")}</section>` : ""}
      ${detailHtml()}`;
  }

  /* ---------- 測驗：看假名選拼音、聽發音選假名，混在一起 ---------- */
  function poolOf() {
    const cells = GROUPS.filter((g) => set.groups.has(g.id)).flatMap((g) => g.rows.flatMap(cellsOf)).filter(Boolean);
    return cells.flatMap((c) => (set.script === "h" ? [c] : set.script === "k" ? [{ k: toKata(c.k), r: c.r }] : [c, { k: toKata(c.k), r: c.r }]));
  }
  function newQuiz() {
    const pool = poolOf();
    const qs = shuffle([...pool]).slice(0, QUIZ_N).map((c, i) => {
      const listen = i % 2 === 1;
      // 同音的字（じ／ぢ、お／を）不放在同一題的選項裡
      const others = shuffle(pool.filter((x) => x.r !== c.r));
      const opts = [];
      for (const x of others) {
        const v = listen ? x.k : x.r;
        if (!opts.includes(v)) opts.push(v);
        if (opts.length === 3) break;
      }
      const answer = listen ? c.k : c.r;
      return { listen, cell: c, answer, options: shuffle([answer, ...opts]) };
    });
    quiz = { qs, picks: new Map() };
  }
  function quizHtml() {
    const n = poolOf().length;
    const settings = `
      <div class="cgoal">
        <div class="kopts"><b>字</b>${[["h", "平假名"], ["k", "片假名"], ["hk", "兩種混合"]].map(([v, t]) =>
          `<button data-script="${v}" class="${set.script === v ? "on" : ""}">${t}</button>`).join("")}</div>
        <div class="kopts"><b>範圍</b>${GROUPS.map((g) => `<button data-group="${esc(g.id)}" class="${set.groups.has(g.id) ? "on" : ""}">${esc(set.script === "k" ? toKata(g.id) : g.id)}</button>`).join("")}
          <button data-act="all">全選</button><button data-act="none">清除</button></div>
        <div class="muted">共 ${n} 個字，每次出 ${Math.min(QUIZ_N, n)} 題：看假名選拼音，或聽發音選假名。</div>
      </div>`;
    if (!quiz) return `${settings}<button data-act="quiz" ${n < 4 ? "disabled" : ""}>開始測驗</button>${n < 4 ? `<span class="muted">　至少選一行</span>` : ""}`;
    const right = quiz.qs.filter((q, i) => quiz.picks.get(i) === q.answer).length;
    const finished = quiz.picks.size === quiz.qs.length;
    const wrong = quiz.qs.filter((q, i) => quiz.picks.has(i) && quiz.picks.get(i) !== q.answer);
    return `${settings}<ol class="lquiz">${quiz.qs.map((q, i) => {
      const pick = quiz.picks.get(i);
      return `<li data-q="${i}">
        <div class="lq">${q.listen ? `${sayBtn(q.cell.k)}<span class="muted">聽發音，選假名</span>` : `<b class="kq">${esc(q.cell.k)}</b> <span class="muted">選出拼音</span>`}</div>
        <div class="lopts">${q.options.map((o) => {
          const cls = pick == null ? "" : o === q.answer ? " right" : o === pick ? " wrong" : "";
          return `<button data-opt="${esc(o)}" class="lopt${q.listen ? " kopt" : ""}${cls}" ${pick == null ? "" : "disabled"}>${esc(o)}</button>`;
        }).join("")}</div>
        ${pick != null ? `<div class="lans muted">${esc(q.cell.k)}　${esc(q.cell.r)}</div>` : ""}
      </li>`;
    }).join("")}</ol>
    ${finished ? `<p class="lscore"><b>答對 ${right} / ${quiz.qs.length}</b>${right === quiz.qs.length ? "　全對！" : `　要再看的字：${wrong.map((q) => `${esc(q.cell.k)} ${esc(q.cell.r)}`).join("、")}`}</p>` : ""}
    <button data-act="quiz">${finished ? "再考一次" : "重新出題"}</button>`;
  }

  function render() {
    container.innerHTML = `
      <div class="readerbar">
        <button data-act="back">← 課程</button>
        <div class="vtitle"><strong>五十音</strong></div>
        <div class="ktabs">${[["h", "平假名"], ["k", "片假名"], ["q", "測驗"]].map(([v, t]) => `<button data-tab="${v}" class="${tab === v ? "on" : ""}">${t}</button>`).join("")}</div>
      </div>
      ${tab === "q" ? `<section class="lsec">${quizHtml()}</section>` : tablesHtml()}`;
  }

  function onClick(e) {
    const b = e.target.closest("button");
    if (!b || b.classList.contains("say")) return; // 發音由 app.js 統一處理
    const act = b.dataset.act;
    if (act === "back") return ctx.onBack();
    if (b.dataset.tab) { tab = b.dataset.tab; sel = null; shown.clear(); render(); return scrollTo(0, 0); }
    if (act === "mask") { masked = !masked; shown.clear(); return render(); }
    if (b.dataset.kana) {
      const k = b.dataset.kana;
      ctx.speak(k);
      sel = k;
      if (masked) shown.add(k);
      return render();
    }
    if (b.dataset.script) { set.script = b.dataset.script; saveSet(set); quiz = null; return render(); }
    if (b.dataset.group) {
      const g = b.dataset.group;
      set.groups.has(g) ? set.groups.delete(g) : set.groups.add(g);
      saveSet(set); quiz = null; return render();
    }
    if (act === "all" || act === "none") { set.groups = new Set(act === "all" ? GROUPS.map((g) => g.id) : []); saveSet(set); quiz = null; return render(); }
    if (act === "quiz") { newQuiz(); return render(); }
    if (b.dataset.opt != null && quiz) {
      const i = +b.closest("[data-q]").dataset.q;
      if (!quiz.picks.has(i)) { quiz.picks.set(i, b.dataset.opt); render(); }
    }
  }

  return {
    open() {
      const entering = container.onclick !== onClick;
      container.onclick = onClick; // 和課程頁共用同一個容器，每次進來重新接手點擊
      render();
      if (entering) scrollTo(0, 0);
    },
  };
}
