// 30 天課程每一天的內容（大綱在 course.js）。
// 欄位沿用全站慣例：thai ＝泰文、roman ＝拼音、english ＝意思（英文）；note / explain / tips 是中文說明。
// 拼音一律標聲調（使用者看不懂泰文字，不標會念錯、記錯）：
//   中平聲不標（a）、低聲 à、降聲 â、高聲 á、升聲 ǎ，符號標在該音節的第一個母音上。
// 對話的 who 對應 people 的代號；B 固定是學習者（台灣來的 Ming）。
// Day 1–3 寫在這裡（完整欄位）；其他天在 lessons-w1〜w4.js，用精簡的陣列格式，載入時轉成同樣的結構：
//   words: [thai, roman, english, note]、lines: [who, thai, roman, english]、
//   patterns: [thai, roman, english, explain, [[thai, roman, english], ...]]
import { W1 } from "./lessons-w1.js";
import { W2 } from "./lessons-w2.js";
import { W3 } from "./lessons-w3.js";
import { W4 } from "./lessons-w4.js";

export const TONE_LEGEND = [
  ["a", "中平聲"], ["à", "低聲"], ["â", "降聲"], ["á", "高聲"], ["ǎ", "升聲"],
];

const ex = ([thai, roman, english]) => ({ thai, roman, english });
export const expand = (c) => ({
  words: c.words.map(([thai, roman, english, note = ""]) => ({ thai, roman, english, note })),
  dialogue: { scene: c.scene, people: c.people, lines: c.lines.map(([who, ...rest]) => ({ who, ...ex(rest) })) },
  patterns: c.patterns.map(([thai, roman, english, explain, examples]) => ({ thai, roman, english, explain, examples: examples.map(ex) })),
  tips: c.tips,
});

export const LESSONS = {
  1: {
    words: [
      { thai: "สวัสดี", roman: "sàwàtdee", english: "hello / goodbye", note: "見面、道別都用這一句" },
      { thai: "ครับ", roman: "khráp", english: "(polite ending, male)", note: "男生說話加在句尾，聽起來有禮貌；也可以單獨當「好的、是」" },
      { thai: "ค่ะ", roman: "khâ", english: "(polite ending, female)", note: "女生用；問句時變成高聲 khá（คะ）" },
      { thai: "ขอบคุณ", roman: "khòp khun", english: "thank you", note: "後面加 khráp / khâ" },
      { thai: "ขอโทษ", roman: "khǒ thôt", english: "sorry / excuse me", note: "道歉、借過、叫住別人都可以用" },
      { thai: "ไม่เป็นไร", roman: "mâi pen rai", english: "never mind / you're welcome", note: "回應道謝或道歉，泰國人很常說" },
      { thai: "สบายดีไหม", roman: "sàbai dee mǎi", english: "how are you?", note: "mǎi 放句尾就是問句" },
      { thai: "สบายดี", roman: "sàbai dee", english: "I'm fine", note: "sàbai ＝舒服、自在" },
      { thai: "ใช่", roman: "châi", english: "yes / right", note: "確認「對、是的」" },
      { thai: "ไม่เข้าใจ", roman: "mâi khâo jai", english: "I don't understand", note: "mâi ＋動詞＝否定" },
      { thai: "พูด", roman: "phût", english: "to speak", note: "" },
      { thai: "ช้า ๆ", roman: "chá chá", english: "slowly", note: "疊字表示「慢慢地」" },
    ],
    dialogue: {
      scene: "Ming 住進曼谷的公寓，在樓下的小店遇到老闆娘 Nók。",
      people: { A: "Nók（老闆娘）", B: "Ming（你）" },
      lines: [
        { who: "A", thai: "สวัสดีค่ะ", roman: "sàwàtdee khâ", english: "Hello." },
        { who: "B", thai: "สวัสดีครับ สบายดีไหมครับ", roman: "sàwàtdee khráp. sàbai dee mǎi khráp", english: "Hello. How are you?" },
        { who: "A", thai: "สบายดีค่ะ แล้วคุณล่ะ", roman: "sàbai dee khâ. láeo khun lâ", english: "I'm fine. And you?" },
        { who: "B", thai: "สบายดีครับ ขอบคุณครับ", roman: "sàbai dee khráp. khòp khun khráp", english: "I'm fine, thank you." },
        { who: "A", thai: "วันนี้อากาศร้อนมากเลยนะคะ", roman: "wan ní akàt rón mâk loei ná khá", english: "It's really hot today, isn't it?" },
        { who: "B", thai: "ขอโทษครับ ไม่เข้าใจ พูดช้า ๆ หน่อยได้ไหมครับ", roman: "khǒ thôt khráp. mâi khâo jai. phût chá chá nòi dâi mǎi khráp", english: "Sorry, I don't understand. Could you speak slowly?" },
        { who: "A", thai: "ได้ค่ะ วันนี้ ร้อน มาก", roman: "dâi khâ. wan ní... rón... mâk", english: "Sure. Today... hot... very." },
        { who: "B", thai: "ใช่ครับ ร้อนมาก", roman: "châi khráp. rón mâk", english: "Yes, very hot." },
        { who: "A", thai: "ขอโทษนะคะ พูดเร็วไป", roman: "khǒ thôt ná khá. phût reo pai", english: "Sorry, I spoke too fast." },
        { who: "B", thai: "ไม่เป็นไรครับ สวัสดีครับ", roman: "mâi pen rai khráp. sàwàtdee khráp", english: "No problem. Bye!" },
      ],
    },
    patterns: [
      {
        thai: "…ครับ / …ค่ะ", roman: "... khráp / ... khâ", english: "(polite ending)",
        explain: "幾乎每句話最後都加上，男生 khráp、女生 khâ。不加會聽起來很隨便。",
        examples: [
          { thai: "สวัสดีครับ", roman: "sàwàtdee khráp", english: "Hello. (male)" },
          { thai: "ขอบคุณค่ะ", roman: "khòp khun khâ", english: "Thank you. (female)" },
          { thai: "ขอโทษครับ", roman: "khǒ thôt khráp", english: "Excuse me. (male)" },
        ],
      },
      {
        thai: "…หน่อยได้ไหม", roman: "... nòi dâi mǎi", english: "could you … (please)?",
        explain: "客氣地請別人做一件事：動作＋nòi（一下）＋dâi mǎi（可以嗎）。",
        examples: [
          { thai: "พูดช้า ๆ หน่อยได้ไหมครับ", roman: "phût chá chá nòi dâi mǎi khráp", english: "Could you speak slowly?" },
          { thai: "พูดอีกทีได้ไหมคะ", roman: "phût ìk thee dâi mǎi khá", english: "Could you say it again?" },
          { thai: "ช่วยหน่อยได้ไหมครับ", roman: "chûai nòi dâi mǎi khráp", english: "Could you help me?" },
        ],
      },
      {
        thai: "ไม่เป็นไร", roman: "mâi pen rai", english: "never mind / it's okay",
        explain: "別人道謝、道歉，或事情不嚴重時都可以回這句。",
        examples: [
          { thai: "ขอโทษค่ะ — ไม่เป็นไรครับ", roman: "khǒ thôt khâ — mâi pen rai khráp", english: "Sorry. — It's okay." },
          { thai: "ขอบคุณครับ — ไม่เป็นไรค่ะ", roman: "khòp khun khráp — mâi pen rai khâ", english: "Thank you. — You're welcome." },
        ],
      },
    ],
    tips: [
      "打招呼時常會雙手合十微微點頭（wâi），對長輩做；對店員、小朋友點頭微笑就好。",
      "khráp / khâ 依「說話的人」的性別選，跟對方是誰無關。",
      "聽不懂就大方說 mâi khâo jai，再接 phût chá chá nòi dâi mǎi，泰國人通常會很樂意放慢。",
      "khòp（謝）是低聲、khǒ（請求）是升聲，兩個很像，跟著發音多念幾次。",
    ],
  },

  2: {
    words: [
      { thai: "ผม", roman: "phǒm", english: "I (male)", note: "男生自稱" },
      { thai: "ฉัน", roman: "chǎn", english: "I (female)", note: "女生自稱（口語也常用自己的小名當「我」）" },
      { thai: "คุณ", roman: "khun", english: "you", note: "有禮貌的「你」，也放在名字前當「先生／小姐」" },
      { thai: "ชื่อ", roman: "chûe", english: "name / to be named", note: "phǒm chûe Ming ＝我叫 Ming" },
      { thai: "อะไร", roman: "àrai", english: "what", note: "放在句尾" },
      { thai: "มาจาก", roman: "ma jàk", english: "to come from", note: "ma ＝來、jàk ＝從" },
      { thai: "ที่ไหน", roman: "thî nǎi", english: "where", note: "口語常縮成 nǎi：ma jàk nǎi？" },
      { thai: "เป็น", roman: "pen", english: "to be (+ noun)", note: "後面接身分、職業：pen khru ＝是老師" },
      { thai: "คนไทย", roman: "khon thai", english: "Thai person", note: "khon ＝人；khon tâiwǎn ＝台灣人" },
      { thai: "เที่ยว", roman: "thîao", english: "to travel / go out for fun", note: "ma thîao ＝來玩" },
      { thai: "ทำงาน", roman: "tham ngan", english: "to work", note: "tham ＝做、ngan ＝工作" },
      { thai: "ยินดีที่ได้รู้จัก", roman: "yindee thî dâi rújàk", english: "nice to meet you", note: "不用加主詞，直接說就很自然" },
      { thai: "เหมือนกัน", roman: "mǔean kan", english: "too / the same", note: "對方說了什麼，你也是，就加這句" },
    ],
    dialogue: {
      scene: "Ming 在青年旅館的交誼廳認識了泰國女生 Nók。",
      people: { A: "Nók", B: "Ming（你）" },
      lines: [
        { who: "A", thai: "สวัสดีค่ะ คุณชื่ออะไรคะ", roman: "sàwàtdee khâ. khun chûe àrai khá", english: "Hi! What's your name?" },
        { who: "B", thai: "ผมชื่อหมิงครับ แล้วคุณล่ะครับ", roman: "phǒm chûe Ming khráp. láeo khun lâ khráp", english: "My name is Ming. And you?" },
        { who: "A", thai: "ฉันชื่อนกค่ะ คุณมาจากไหนคะ", roman: "chǎn chûe Nók khâ. khun ma jàk nǎi khá", english: "I'm Nok. Where are you from?" },
        { who: "B", thai: "ผมมาจากไต้หวันครับ", roman: "phǒm ma jàk tâiwǎn khráp", english: "I'm from Taiwan." },
        { who: "A", thai: "โอ้ ไต้หวัน มาเที่ยวเหรอคะ", roman: "ôh, tâiwǎn! ma thîao rǒe khá", english: "Oh, Taiwan! Are you here on vacation?" },
        { who: "B", thai: "ใช่ครับ มาเที่ยว คุณเป็นคนกรุงเทพฯ ใช่ไหมครับ", roman: "châi khráp, ma thîao. khun pen khon krungthêp châi mǎi khráp", english: "Yes, on vacation. You're from Bangkok, right?" },
        { who: "A", thai: "ไม่ใช่ค่ะ ฉันเป็นคนเชียงใหม่", roman: "mâi châi khâ. chǎn pen khon chiang mài", english: "No, I'm from Chiang Mai." },
        { who: "B", thai: "คุณทำงานอะไรครับ", roman: "khun tham ngan àrai khráp", english: "What do you do?" },
        { who: "A", thai: "ฉันเป็นครูค่ะ แล้วคุณล่ะ", roman: "chǎn pen khru khâ. láeo khun lâ", english: "I'm a teacher. And you?" },
        { who: "B", thai: "ผมเป็นวิศวกรครับ ยินดีที่ได้รู้จักครับ", roman: "phǒm pen wítsàwákon khráp. yindee thî dâi rújàk khráp", english: "I'm an engineer. Nice to meet you." },
        { who: "A", thai: "ยินดีที่ได้รู้จักเหมือนกันค่ะ", roman: "yindee thî dâi rújàk mǔean kan khâ", english: "Nice to meet you too." },
      ],
    },
    patterns: [
      {
        thai: "ผม / ฉัน ชื่อ…", roman: "phǒm / chǎn chûe ...", english: "my name is …",
        explain: "自我介紹第一句。問別人就說 khun chûe àrai（你叫什麼名字）。",
        examples: [
          { thai: "ผมชื่อหมิงครับ", roman: "phǒm chûe Ming khráp", english: "My name is Ming. (male)" },
          { thai: "ฉันชื่อนกค่ะ", roman: "chǎn chûe Nók khâ", english: "My name is Nok. (female)" },
          { thai: "คุณชื่ออะไรครับ", roman: "khun chûe àrai khráp", english: "What's your name?" },
        ],
      },
      {
        thai: "มาจาก…", roman: "ma jàk ...", english: "(I) come from …",
        explain: "說自己從哪裡來；問人就把地名換成 nǎi（哪裡）。",
        examples: [
          { thai: "ผมมาจากไต้หวันครับ", roman: "phǒm ma jàk tâiwǎn khráp", english: "I'm from Taiwan." },
          { thai: "คุณมาจากไหนคะ", roman: "khun ma jàk nǎi khá", english: "Where are you from?" },
          { thai: "มาจากไทเปครับ", roman: "ma jàk thaipe khráp", english: "(I'm) from Taipei." },
        ],
      },
      {
        thai: "เป็น…", roman: "pen ...", english: "to be (a) …",
        explain: "後面接名詞（身分、職業、哪裡人）。接形容詞時不用 pen，例如「很熱」直接說 rón mâk。",
        examples: [
          { thai: "ผมเป็นคนไต้หวันครับ", roman: "phǒm pen khon tâiwǎn khráp", english: "I'm Taiwanese." },
          { thai: "ฉันเป็นครูค่ะ", roman: "chǎn pen khru khâ", english: "I'm a teacher." },
          { thai: "คุณเป็นคนไทยใช่ไหมครับ", roman: "khun pen khon thai châi mǎi khráp", english: "You're Thai, right?" },
        ],
      },
    ],
    tips: [
      "泰國人幾乎都有小名（chûe lên），像 Nók（鳥）、Ploy、Bank，朋友之間都叫小名，可以問 chûe lên àrai？",
      "口語常省略主詞：直接說 ma jàk tâiwǎn khráp 就很自然。",
      "…châi mǎi（對吧？）放句尾，可以把任何一句話變成確認的問句。",
      "ไหม 問句詞是升聲 mǎi，跟「不」mâi（降聲）只差聲調，意思完全不同。",
    ],
  },

  3: {
    words: [
      { thai: "หนึ่ง", roman: "nùeng", english: "1", note: "" },
      { thai: "สอง", roman: "sǒng", english: "2", note: "" },
      { thai: "สาม", roman: "sǎm", english: "3", note: "" },
      { thai: "สี่", roman: "sì", english: "4", note: "" },
      { thai: "ห้า", roman: "hâ", english: "5", note: "" },
      { thai: "หก", roman: "hòk", english: "6", note: "" },
      { thai: "เจ็ด", roman: "jèt", english: "7", note: "" },
      { thai: "แปด", roman: "pàet", english: "8", note: "" },
      { thai: "เก้า", roman: "kâo", english: "9", note: "" },
      { thai: "สิบ", roman: "sìp", english: "10", note: "" },
      { thai: "สิบเอ็ด", roman: "sìp èt", english: "11", note: "個位數的 1 要說 èt，不是 nùeng：21 ＝ yî sìp èt" },
      { thai: "ยี่สิบ", roman: "yî sìp", english: "20", note: "20 特別說 yî sìp（不是 sǒng sìp）；30 起正常：sǎm sìp" },
      { thai: "ร้อย", roman: "rói", english: "100", note: "120 ＝ rói yî sìp；口語 150 常說 rói hâ" },
      { thai: "พัน", roman: "phan", english: "1,000", note: "" },
      { thai: "เท่าไหร่", roman: "thâo rài", english: "how much?", note: "放在東西後面：an ní thâo rài" },
      { thai: "บาท", roman: "bàht", english: "baht", note: "泰銖" },
      { thai: "อันนี้", roman: "an ní", english: "this one", note: "用手指著東西說，不知道名字時最好用" },
      { thai: "อันนั้น", roman: "an nán", english: "that one", note: "" },
      { thai: "แพง", roman: "phaeng", english: "expensive", note: "phaeng mâk ＝很貴" },
      { thai: "ถูก", roman: "thùk", english: "cheap", note: "" },
      { thai: "กิโลละ", roman: "kìlo lá", english: "per kilo", note: "lá ＝每…：an lá sìp bàht ＝一個 10 銖" },
      { thai: "ทอน", roman: "thon", english: "(give) change", note: "老闆找錢時會說" },
    ],
    dialogue: {
      scene: "Ming 在市場的水果攤買芒果。",
      people: { A: "老闆娘", B: "Ming（你）" },
      lines: [
        { who: "B", thai: "มะม่วงกิโลละเท่าไหร่ครับ", roman: "mámûang kìlo lá thâo rài khráp", english: "How much are the mangoes per kilo?" },
        { who: "A", thai: "กิโลละหกสิบบาทค่ะ", roman: "kìlo lá hòk sìp bàht khâ", english: "Sixty baht a kilo." },
        { who: "B", thai: "แล้วอันนั้นล่ะครับ", roman: "láeo an nán lâ khráp", english: "And that one?" },
        { who: "A", thai: "อันนั้นมังคุด กิโลละแปดสิบค่ะ", roman: "an nán mangkhút, kìlo lá pàet sìp khâ", english: "That's mangosteen, eighty a kilo." },
        { who: "B", thai: "เอามะม่วงสองกิโลครับ", roman: "ao mámûang sǒng kìlo khráp", english: "I'll take two kilos of mangoes." },
        { who: "A", thai: "สองกิโล ร้อยยี่สิบบาทค่ะ", roman: "sǒng kìlo, rói yî sìp bàht khâ", english: "Two kilos, one hundred twenty baht." },
        { who: "B", thai: "นี่ครับ ห้าร้อย", roman: "nî khráp, hâ rói", english: "Here you are, five hundred." },
        { who: "A", thai: "รับห้าร้อย ทอนสามร้อยแปดสิบค่ะ", roman: "ráp hâ rói, thon sǎm rói pàet sìp khâ", english: "Five hundred received, three hundred eighty change." },
        { who: "B", thai: "ขอบคุณครับ", roman: "khòp khun khráp", english: "Thank you." },
        { who: "A", thai: "ขอบคุณค่ะ", roman: "khòp khun khâ", english: "Thank you." },
      ],
    },
    patterns: [
      {
        thai: "…เท่าไหร่", roman: "... thâo rài", english: "how much is …?",
        explain: "東西＋thâo rài。不知道東西叫什麼，就指著說 an ní thâo rài。",
        examples: [
          { thai: "อันนี้เท่าไหร่ครับ", roman: "an ní thâo rài khráp", english: "How much is this?" },
          { thai: "มะม่วงกิโลละเท่าไหร่คะ", roman: "mámûang kìlo lá thâo rài khá", english: "How much are mangoes per kilo?" },
          { thai: "ทั้งหมดเท่าไหร่ครับ", roman: "tháng mòt thâo rài khráp", english: "How much is it all together?" },
        ],
      },
      {
        thai: "(數字) บาท", roman: "(number) bàht", english: "… baht",
        explain: "數字直接接 bàht。重點是聽懂老闆報的價錢：先抓 rói（百）、sìp（十）。",
        examples: [
          { thai: "ห้าสิบบาท", roman: "hâ sìp bàht", english: "50 baht" },
          { thai: "ร้อยยี่สิบบาท", roman: "rói yî sìp bàht", english: "120 baht" },
          { thai: "สามร้อยแปดสิบบาท", roman: "sǎm rói pàet sìp bàht", english: "380 baht" },
        ],
      },
      {
        thai: "อันนี้ / อันนั้น", roman: "an ní / an nán", english: "this one / that one",
        explain: "an 是東西的通用量詞，ní ＝這、nán ＝那。點東西、問價錢都靠它。",
        examples: [
          { thai: "เอาอันนี้ครับ", roman: "ao an ní khráp", english: "I'll take this one." },
          { thai: "อันนั้นแพงไหมคะ", roman: "an nán phaeng mǎi khá", english: "Is that one expensive?" },
          { thai: "อันนี้ถูกกว่า", roman: "an ní thùk kwà", english: "This one is cheaper." },
        ],
      },
    ],
    tips: [
      "市場、小吃攤偶爾會看到泰文數字 ๑๒๓…，看不懂就直接問 thâo rài，或請老闆用手機計算機打給你看。",
      "口語常把尾數簡化：rói hâ ＝150、sǒng rói hâ ＝250（不是 105、205）。",
      "最容易搞混：sì（4）和 sìp（10）、sǒng（2）和 sǎm（3），聽價錢時多注意。"
    ],
  },
};

for (const week of [W1, W2, W3, W4]) {
  for (const [day, c] of Object.entries(week)) LESSONS[day] = expand(c);
}
