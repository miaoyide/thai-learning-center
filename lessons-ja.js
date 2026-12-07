// 30 天日語課程每一天的內容（大綱在 course-ja.js），由 Claude 手寫。
// 欄位沿用全站慣例：thai ＝日文（漢字＋假名）、roman ＝羅馬拼音、english ＝意思（日文版用中文）；note / explain / tips 是中文說明。
// 羅馬拼音用平文式：長音加橫線（ō ū ā ē，ii / ei 照寫），助詞照發音寫（は → wa、を → o、へ → e），詞之間空格。
// 格式同 lessons-w*.js 的精簡陣列：words: [日文, 拼音, 中文, 說明]、lines: [who, 日文, 拼音, 中文]、
//   patterns: [日文, 拼音, 中文, 說明, [[日文, 拼音, 中文], ...]]
import { expand } from "./lessons.js";
import { JA1 } from "./lessons-ja1.js";
import { JA2 } from "./lessons-ja2.js";

export const LESSONS_JA = {};
for (const week of [JA1, JA2]) {
  for (const [day, c] of Object.entries(week)) LESSONS_JA[day] = expand(c);
}
