// 日文發音用的文字：Google 語音念「單獨的漢字詞」常念錯讀音（四 念成 shi、七 念成 shichi、一 念成 hitotsu），
// 所以含漢字的單字改用羅馬拼音換成平假名再念（四 yon → よん）。句子保留漢字，前後文能讓語音選對讀音、聲調也比較自然。
// 只有平假名、片假名的字本來就念得對，不換。

const KANA = {
  a: "あ", i: "い", u: "う", e: "え", o: "お",
  ka: "か", ki: "き", ku: "く", ke: "け", ko: "こ", kya: "きゃ", kyu: "きゅ", kyo: "きょ",
  sa: "さ", shi: "し", si: "し", su: "す", se: "せ", so: "そ", sha: "しゃ", shu: "しゅ", sho: "しょ", she: "しぇ",
  ta: "た", chi: "ち", tsu: "つ", te: "て", to: "と", cha: "ちゃ", chu: "ちゅ", cho: "ちょ", che: "ちぇ", ti: "てぃ",
  na: "な", ni: "に", nu: "ぬ", ne: "ね", no: "の", nya: "にゃ", nyu: "にゅ", nyo: "にょ",
  ha: "は", hi: "ひ", fu: "ふ", he: "へ", ho: "ほ", hya: "ひゃ", hyu: "ひゅ", hyo: "ひょ", fa: "ふぁ", fi: "ふぃ", fe: "ふぇ", fo: "ふぉ",
  ma: "ま", mi: "み", mu: "む", me: "め", mo: "も", mya: "みゃ", myu: "みゅ", myo: "みょ",
  ya: "や", yu: "ゆ", yo: "よ",
  ra: "ら", ri: "り", ru: "る", re: "れ", ro: "ろ", rya: "りゃ", ryu: "りゅ", ryo: "りょ",
  wa: "わ", wo: "を", wi: "うぃ", we: "うぇ",
  ga: "が", gi: "ぎ", gu: "ぐ", ge: "げ", go: "ご", gya: "ぎゃ", gyu: "ぎゅ", gyo: "ぎょ",
  za: "ざ", ji: "じ", zu: "ず", ze: "ぜ", zo: "ぞ", ja: "じゃ", ju: "じゅ", jo: "じょ", je: "じぇ",
  da: "だ", de: "で", do: "ど", di: "でぃ",
  ba: "ば", bi: "び", bu: "ぶ", be: "べ", bo: "ぼ", bya: "びゃ", byu: "びゅ", byo: "びょ",
  pa: "ぱ", pi: "ぴ", pu: "ぷ", pe: "ぺ", po: "ぽ", pya: "ぴゃ", pyu: "ぴゅ", pyo: "ぴょ",
};
const LONG = { "ā": "aa", "ī": "ii", "ū": "uu", "ē": "ee", "ō": "ou" };
const VOWEL = /[aiueo]/;

// 平文式羅馬拼音 → 平假名；有換不了的字母時回傳 null
export function romajiToKana(roman) {
  const s = roman.toLowerCase()
    .replace(/[āīūēō]/g, (c) => LONG[c])
    .replace(/\.{3}|…|\(.*?\)/g, " ")
    .replace(/-/g, "");
  let out = "";
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (/[\s/,.!?]/.test(c)) { out += " "; i++; continue; }
    if (c === "'") { i++; continue; }
    // 促音：子音重複（kk、tt…），或 cch / tch
    if (c !== "n" && !VOWEL.test(c) && (s[i + 1] === c || ((c === "c" || c === "t") && s.startsWith("ch", i + 1)))) { out += "っ"; i++; continue; }
    // ん：後面不是母音也不是 y
    if (c === "n" && !(VOWEL.test(s[i + 1] || "") || s[i + 1] === "y")) { out += "ん"; i++; continue; }
    const hit = [3, 2, 1].map((n) => s.slice(i, i + n)).find((t) => KANA[t]);
    if (!hit) return null;
    out += KANA[hit];
    i += hit.length;
  }
  return out.replace(/\s+/g, " ").trim();
}

const HAS_KANJI = /[一-龯々]/;
const SENTENCE = /[。？！、?!]/;

// 要念的文字。lang 不是 ja、沒有拼音、是句子、沒有漢字，都照原文（拿掉〜…這類符號）
export function ttsText(text, roman, lang) {
  const plain = String(text || "").replace(/〜|～|…|\.{3}|—/g, " ").trim();
  if (lang !== "ja" || !roman || SENTENCE.test(plain) || plain.length > 12 || !HAS_KANJI.test(plain)) return plain;
  return romajiToKana(roman) || plain;
}
