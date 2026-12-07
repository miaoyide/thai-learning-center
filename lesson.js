// 課程頁：30 天課程列表＋每一課（單字、對話、句型、小提醒、小測驗）。
// 內容是固定的（各語言的大綱與每天內容，見 COURSES），不呼叫 API，離線也能用。
// 完成狀態存在這台裝置的 localStorage（泰文 courseDone，其他語言 courseDone:<課程 id>）。
import { COURSE } from "./course.js";
import { LESSONS, TONE_LEGEND } from "./lessons.js";
import { COURSE_JA } from "./course-ja.js";
import { LESSONS_JA } from "./lessons-ja.js";
import { ttsText } from "./tts-ja.js";

// 每種語言的課程。meaning：意思欄是什麼語言；legend：拼音符號說明
export const COURSES = {
  th: { ...COURSE, lessons: LESSONS, meaning: "英文", legend: { label: "聲調", items: TONE_LEGEND } },
  ja: { ...COURSE_JA, lessons: LESSONS_JA, intro: { sub: "kana", title: "五十音", desc: "還看不懂假名？先學平假名、片假名，附字源、例字與測驗" }, meaning: "中文", legend: { label: "拼音", items: [["ō ū ā ē", "長音，拉長念"], ["kk tt ss pp", "促音，停一拍"], ["n'", "ん，和後面分開念"]] } },
};
const QUIZ_N = 6;        // 每一課的小測驗題數
const REVIEW_QUIZ_N = 10; // 複習日的綜合測驗題數



const doneKey = (c) => (c.lang === "th" ? "courseDone" : `courseDone:${c.id}`);
const loadDoneOf = (c) => { try { return new Set(JSON.parse(localStorage.getItem(doneKey(c)) || "[]")); } catch { return new Set(); } };
const saveDoneOf = (c, s) => { try { localStorage.setItem(doneKey(c), JSON.stringify([...s].sort((a, b) => a - b))); } catch {} };
const readyIn = (c, d) => !!d && (d.review ? d.reviewDays.every((n) => c.lessons[n]) : !!c.lessons[d.day]);

export const lessonTag = (day) => `Day ${day}`;
// 首頁「繼續上課」：第一個有內容、還沒完成的一課
export function nextLesson(c) {
  const done = loadDoneOf(c);
  const d = c.days.find((x) => readyIn(c, x) && !done.has(x.day));
  return d ? { day: d.day, title: d.title, started: done.size > 0 } : null;
}

const shuffle = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// course：COURSES 裡的一個課程
// ctx: { esc, ICON, speak(text), canEdit(), has(thai), addCards([{ kind, thai, roman, english, lead, examples, day }]), onOpen(day) }
export function mountCourse(container, course, ctx) {
  const { esc, ICON } = ctx;
  const COURSE = course, LESSONS = course.lessons;
  const dayOf = (n) => COURSE.days.find((x) => x.day === n);
  // 能不能上：一般課要有內容；複習日要它涵蓋的每一課都有內容
  const ready = (d) => readyIn(course, d);
  const loadDone = () => loadDoneOf(course);
  const saveDone = (s) => saveDoneOf(course, s);
  let day = null;       // 正在看的那一課；null ＝課程列表
  let masked = false;   // 對話遮罩：只聽發音，點一句才顯示拼音與意思
  const shown = new Set(); // 遮罩時已點開的句子
  let quiz = null;      // { qs: [...], picks: Map(i → 選項) }
  let busy = false;
  let msg = "";

  // 日文含漢字的單字改念拼音換成的假名（見 tts-ja.js）
  const sayBtn = (t, r) => `<button type="button" class="say" title="發音" data-say="${esc(ttsText(t.replace(/\(.*?\)/g, " "), r, course.lang))}">${ICON.play}</button>`;
  const lineHtml = (e) => `
    <div class="thai">${sayBtn(e.thai, e.roman)}${esc(e.thai)}</div>
    ${e.roman ? `<div class="roman">${esc(e.roman)}</div>` : ""}
    ${e.english ? `<div class="english">${esc(e.english)}</div>` : ""}`;

  /* ---------- 課程列表 ---------- */
  function listHtml() {
    const done = loadDone();
    const total = COURSE.days.filter(ready).length;
    return `
      <div class="readerbar">
        <strong class="vtitle">${esc(COURSE.title)}</strong>
        <span class="muted">完成 ${[...done].filter((n) => ready(dayOf(n))).length} / ${total} 課（共 ${COURSE.days.length} 天）</span>
      </div>
      ${COURSE.intro ? `<div class="cdays cintro"><button class="cday" data-sub="${COURSE.intro.sub}"><span class="cnum">入門</span><b>${esc(COURSE.intro.title)}</b><small>${esc(COURSE.intro.desc)}</small></button></div>` : ""}
      ${COURSE.weeks.map((w) => `
        <h3 class="cweek">${esc(w.title)}</h3>
        <div class="cdays">${COURSE.days.filter((d) => d.day >= w.from && d.day <= w.to).map((d) => {
          const ok = ready(d);
          return `<button class="cday${done.has(d.day) ? " done" : ""}${d.review ? " review" : ""}" data-day="${d.day}" ${ok ? "" : "disabled"}>
            <span class="cnum">Day ${d.day}${done.has(d.day) ? " ✓" : ""}</span>
            <b>${esc(d.title)}</b>
            <small>${ok ? esc(d.goal) : "準備中"}</small>
          </button>`;
        }).join("")}</div>`).join("")}`;
  }

  /* ---------- 上方導覽與目標（一般課、複習日共用） ---------- */
  const tonesHtml = () => `<div class="tones" title="拼音符號說明">${course.legend.label}　${course.legend.items.map(([m, n]) => `<span><b>${m}</b> ${n}</span>`).join("")}</div>`;
  function topHtml(d) {
    const prev = COURSE.days.filter((x) => x.day < day && ready(x)).pop();
    const next = COURSE.days.find((x) => x.day > day && ready(x));
    return `
      <div class="readerbar">
        <button data-act="list">← 課程</button>
        <div class="vtitle"><strong>Day ${day}　${esc(d.title)}</strong></div>
        <button data-act="go" data-day="${prev?.day ?? ""}" ${prev ? "" : "disabled"} title="上一課">‹</button>
        <button data-act="go" data-day="${next?.day ?? ""}" ${next ? "" : "disabled"} title="下一課">›</button>
      </div>
      <div class="cgoal">
        <div><b>今天的目標</b>　${esc(d.goal)}</div>
        ${d.scene ? `<div class="muted">情境：${esc(d.scene)}</div>` : ""}
        ${tonesHtml()}
      </div>`;
  }
  const doneBtn = () => { const done = loadDone().has(day); return `<button data-act="done" class="${done ? "on" : ""}">${done ? "✓ 已完成" : "完成這一課"}</button>`; };

  /* ---------- 複習日：這一週的課、句型總整理、綜合測驗 ---------- */
  function reviewHtml() {
    const d = dayOf(day);
    const days = d.reviewDays.map(dayOf);
    return `
      ${topHtml(d)}
      <section class="lsec">
        <h3>1. 這一週學了什麼</h3>
        <p class="muted lscene">忘記的地方點進去再看一次。</p>
        <div class="cdays">${days.map((x) => `<button class="cday${loadDone().has(x.day) ? " done" : ""}" data-day="${x.day}">
          <span class="cnum">Day ${x.day}${loadDone().has(x.day) ? " ✓" : ""}</span><b>${esc(x.title)}</b><small>${esc(x.goal)}</small></button>`).join("")}</div>
      </section>
      <section class="lsec">
        <h3>2. 句型總整理</h3>
        ${days.map((x) => LESSONS[x.day].patterns.map((p) => `
          <div class="hl hlpat">
            <div class="cwords">${lineHtml(p)}
              ${p.explain ? `<div class="hlnote">${esc(p.explain)}</div>` : ""}
              <div class="hlex"><div class="hlexi">${lineHtml(p.examples[0])}</div></div>
            </div>
            <span class="cnum muted">Day ${x.day}</span>
          </div>`).join("")).join("")}
      </section>
      <section class="lsec">
        <h3>3. 綜合測驗</h3>
        ${quizHtml()}
      </section>
      <div class="hlbar lfoot">${doneBtn()}</div>`;
  }

  /* ---------- 每一課 ---------- */
  function lessonHtml() {
    const d = COURSE.days.find((x) => x.day === day);
    const L = LESSONS[day];
    const canEdit = ctx.canEdit();
    const items = [...L.words.map((w) => ["words", w]), ...L.patterns.map((p) => ["patterns", p])];
    const pending = items.filter(([, it]) => !ctx.has(it.thai)).length;
    const addBtn = (it) => (!canEdit ? "" : ctx.has(it.thai)
      ? `<button class="icon" disabled title="已在字卡裡">✓</button>`
      : `<button class="icon" data-act="add" title="加入字卡" ${busy ? "disabled" : ""}>${ICON.plus}</button>`);
    return `
      ${topHtml(d)}

      <section class="lsec">
        <h3>1. 單字 <small>${L.words.length}</small></h3>
        <div class="hlwords">${L.words.map((w, i) => `
          <div class="hl" data-k="words" data-i="${i}">
            <div class="cwords">${lineHtml(w)}${w.note ? `<div class="hlnote">${esc(w.note)}</div>` : ""}</div>
            ${addBtn(w)}
          </div>`).join("")}</div>
      </section>

      <section class="lsec">
        <h3>2. 對話</h3>
        <p class="muted lscene">${esc(L.dialogue.scene)}</p>
        <div class="dbar">
          <button data-act="playall">${ICON.play} 整段播放</button>
          <button data-act="mask" class="${masked ? "on" : ""}" title="先只聽發音，點一句才顯示拼音與意思">遮罩</button>
        </div>
        <div class="dlines${masked ? " masked" : ""}">${L.dialogue.lines.map((l, i) => `
          <div class="dline who-${l.who}${shown.has(i) ? " shown" : ""}" data-i="${i}">
            <span class="dwho">${esc(L.dialogue.people[l.who])}</span>
            <div class="cwords">${lineHtml(l)}</div>
          </div>`).join("")}</div>
      </section>

      <section class="lsec">
        <h3>3. 句型 <small>${L.patterns.length}</small></h3>
        ${L.patterns.map((p, i) => `
          <div class="hl hlpat" data-k="patterns" data-i="${i}">
            <div class="cwords">${lineHtml(p)}
              ${p.explain ? `<div class="hlnote">${esc(p.explain)}</div>` : ""}
              <div class="hlex">${p.examples.map((e) => `<div class="hlexi">${lineHtml(e)}</div>`).join("")}</div>
            </div>
            ${addBtn(p)}
          </div>`).join("")}
      </section>

      <section class="lsec">
        <h3>4. 小提醒</h3>
        <ul class="ltips">${L.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      </section>

      <section class="lsec">
        <h3>5. 小測驗</h3>
        ${quizHtml()}
      </section>

      <div class="hlbar lfoot">
        ${canEdit && pending ? `<button data-act="all" ${busy ? "disabled" : ""}>全部加入字卡（${pending}）</button>` : ""}
        ${doneBtn()}
        <span class="hlmsg" role="status">${esc(msg)}</span>
      </div>`;
  }

  /* ---------- 小測驗：看英文選拼音、聽發音選意思，混在一起 ---------- */
  function newQuiz() {
    const d = dayOf(day);
    const words = d.review ? d.reviewDays.flatMap((n) => LESSONS[n].words) : LESSONS[day].words;
    const pool = words.filter((w) => w.english && w.roman);
    const qs = shuffle([...pool]).slice(0, d.review ? REVIEW_QUIZ_N : QUIZ_N).map((w, i) => {
      const listen = i % 2 === 1;
      const key = listen ? "english" : "roman";
      const others = shuffle(pool.filter((x) => x[key] !== w[key]).map((x) => x[key]));
      return { listen, word: w, answer: w[key], options: shuffle([w[key], ...[...new Set(others)].slice(0, 3)]) };
    });
    quiz = { qs, picks: new Map() };
  }
  function quizHtml() {
    if (!quiz) {
      const review = dayOf(day).review;
      return `<p class="muted">從${review ? "這一週所有" : "這一課的"}單字出 ${review ? REVIEW_QUIZ_N : QUIZ_N} 題：看${course.meaning}選拼音，或聽發音選意思。</p><button data-act="quiz">開始測驗</button>`;
    }
    const right = quiz.qs.filter((q, i) => quiz.picks.get(i) === q.answer).length;
    const finished = quiz.picks.size === quiz.qs.length;
    return `<ol class="lquiz">${quiz.qs.map((q, i) => {
      const pick = quiz.picks.get(i);
      return `<li data-q="${i}">
        <div class="lq">${q.listen ? `${sayBtn(q.word.thai, q.word.roman)}<span class="muted">聽發音，選意思</span>` : `<b>${esc(q.word.english)}</b> <span class="muted">選出拼音</span>`}</div>
        <div class="lopts">${q.options.map((o) => {
          const cls = pick == null ? "" : o === q.answer ? " right" : o === pick ? " wrong" : "";
          return `<button data-opt="${esc(o)}" class="lopt${cls}" ${pick == null ? "" : "disabled"}>${esc(o)}</button>`;
        }).join("")}</div>
        ${pick != null ? `<div class="lans muted">${esc(q.word.thai)}　${esc(q.word.roman)}　${esc(q.word.english)}</div>` : ""}
      </li>`;
    }).join("")}</ol>
    ${finished ? `<p class="lscore"><b>答對 ${right} / ${quiz.qs.length}</b>${right === quiz.qs.length ? "　全對！" : ""}</p>` : ""}
    <button data-act="quiz">${finished ? "再考一次" : "重新出題"}</button>`;
  }

  function render() {
    // 只在內容區重畫，保留捲動位置
    container.innerHTML = !day ? listHtml() : dayOf(day).review ? reviewHtml() : lessonHtml();
  }
  function open(n) {
    n = ready(dayOf(n)) ? n : null;
    if (n !== day) {
      day = n;
      masked = false; shown.clear(); quiz = null; msg = "";
      render();
      scrollTo(0, 0);
    } else render();
  }

  async function add(list) {
    if (!list.length || busy) return;
    busy = true; msg = "加入字卡中…";
    render();
    try {
      await ctx.addCards(list.map(([kind, it]) => ({
        kind, day, thai: it.thai, roman: it.roman, english: it.english,
        lead: kind === "words" ? it.note : it.explain, examples: it.examples,
      })));
      msg = `已加入 ${list.length} 張字卡（標籤：課程、${lessonTag(day)}）`;
    } catch (err) {
      msg = "加入失敗：" + err.message;
    }
    busy = false;
    render();
  }

  container.onclick = (e) => {
    const b = e.target.closest("button");
    if (b?.classList.contains("say")) return; // 發音由 app.js 統一處理
    const act = b?.dataset.act;
    if (b?.dataset.sub) return ctx.onOpen(b.dataset.sub);
    if (b?.dataset.day && !act) return ctx.onOpen(+b.dataset.day);
    if (act === "list") return ctx.onOpen(null);
    if (act === "go" && b.dataset.day) return ctx.onOpen(+b.dataset.day);
    if (!day) return;
    const L = LESSONS[day]; // 複習日沒有（它的按鈕只有測驗與完成）
    if (act === "playall" && L) return ctx.speak(L.dialogue.lines.map((l) => l.thai).join(" "));
    if (act === "mask") { masked = !masked; shown.clear(); return render(); }
    if (act === "quiz") { newQuiz(); return render(); }
    if (act === "done") {
      const s = loadDone();
      s.has(day) ? s.delete(day) : s.add(day);
      saveDone(s);
      return render();
    }
    if (act === "add" && L) {
      const row = b.closest("[data-k]");
      return add([[row.dataset.k, L[row.dataset.k][+row.dataset.i]]]);
    }
    if (act === "all" && L) return add([...L.words.map((w) => ["words", w]), ...L.patterns.map((p) => ["patterns", p])].filter(([, it]) => !ctx.has(it.thai)));
    if (b?.dataset.opt != null && quiz) {
      const i = +b.closest("[data-q]").dataset.q;
      if (!quiz.picks.has(i)) { quiz.picks.set(i, b.dataset.opt); render(); }
      return;
    }
    const line = e.target.closest(".dline");
    if (line && masked) {
      const i = +line.dataset.i;
      shown.has(i) ? shown.delete(i) : shown.add(i);
      line.classList.toggle("shown");
    }
  };

  return { open, render, lang: course.lang };
}
