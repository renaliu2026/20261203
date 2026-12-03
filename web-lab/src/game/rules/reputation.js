// 口碑規則：打烊時星等怎麼變
// 對應規則書：「來客數與口碑星等」
// 驗收：npm run check 的「口碑規則」

import { MIN_STARS, MAX_STARS } from '../config.js';

// 輸入：
//   stars        今天開店時的星等
//   satisfied    滿意的客人數
//   neutral      普通的客人數
//   unsatisfied  不滿的客人數
// 回傳：打烊後的新星等
export function updateStars({ stars, satisfied, neutral, unsatisfied }) {
  const total = satisfied + neutral + unsatisfied;
  if (total === 0) return stars;

  // 比例用「人數 × 100」和「門檻 × 總人數」比，避免小數誤差
  const sat = satisfied * 100;
  const unsat = unsatisfied * 100;
  let change = 0;
  if (sat >= 75 * total) change = 1;
  else if (sat >= 60 * total) change = 0.5;
  else if (sat < 15 * total || unsat >= 40 * total) change = -1;
  else if (sat < 30 * total || unsat >= 25 * total) change = -0.5;

  return Math.min(MAX_STARS, Math.max(MIN_STARS, stars + change));
}
