const KEEP = new Set([...'/:-.,?!@#%&+=_【】《》「」『』，。、：；！？（）']);
const WORD = /[a-zA-Z0-9]/;

// 切成閃字閱讀的單位：連續英數字算一個，其他文字一字一個。
// skipSymbols 會略過表情、星號這類裝飾符號，常用標點留著
export function splitText(text: string, skipSymbols: boolean): string[] {
  const words: string[] = [];
  let current = '';
  for (const char of text) {
    if (WORD.test(char)) {
      current += char;
      continue;
    }
    if (current) words.push(current);
    current = '';
    if (/\s/.test(char)) continue;
    if (!skipSymbols || KEEP.has(char) || /\p{L}|\p{N}/u.test(char)) words.push(char);
  }
  if (current) words.push(current);
  return words;
}
