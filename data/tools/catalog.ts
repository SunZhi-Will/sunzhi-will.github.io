import type { Lang } from '@/types';

// 從 ToolNest 搬進來的小工具。prompts.json 與 fragments.json 是原本的內容，只改了一處標點
export const TOOL_SLUGS = ['qr-code', 'flash-reader', 'unit-converter', 'prompt-composer', 'prompts'] as const;
export type ToolSlug = (typeof TOOL_SLUGS)[number];

export const tools: Record<ToolSlug, Record<Lang, { name: string; lead: string }>> = {
  'qr-code': {
    'zh-TW': { name: 'QR Code 產生器', lead: '貼上網址或文字，換顏色、放 Logo，下載成圖片。' },
    en: { name: 'QR Code Generator', lead: 'Paste a link or text, pick colors, add a logo, and download it as an image.' },
  },
  'flash-reader': {
    'zh-TW': { name: '閃字閱讀', lead: '文字一次只出現一個，眼睛不用移動，專心往下讀。' },
    en: { name: 'Flash Reader', lead: 'Words appear one at a time in the same spot, so your eyes can stay still.' },
  },
  'unit-converter': {
    'zh-TW': { name: '單位換算', lead: '重量、長度、體積，台斤也可以換。' },
    en: { name: 'Unit Converter', lead: 'Weight, length, and volume, including the Taiwanese catty.' },
  },
  'prompt-composer': {
    'zh-TW': { name: '提示詞組合器', lead: '挑幾個片段，組成一段完整的英文提示詞。' },
    en: { name: 'Prompt Composer', lead: 'Pick a few fragments and combine them into one complete prompt.' },
  },
  prompts: {
    'zh-TW': { name: '提示詞庫', lead: '24 則寫好的英文提示詞，把方括號裡的字換成你的內容就能用。' },
    en: { name: 'Prompt Library', lead: '24 ready-made prompts. Replace the words in square brackets with your own.' },
  },
};

// 每個工具一種底色，字色都在底色上清楚可讀
export const toolColors: Record<ToolSlug, { bg: string; ink: string }> = {
  'qr-code': { bg: '#FACC15', ink: '#111111' },
  'flash-reader': { bg: '#111111', ink: '#FFFFFF' },
  'unit-converter': { bg: '#DFE8FF', ink: '#14245C' },
  'prompt-composer': { bg: '#FF7A59', ink: '#1F0A04' },
  prompts: { bg: '#0F4C3A', ink: '#F4FFE8' },
};

export const toolsCopy = {
  'zh-TW': {
    title: '小工具',
    lead: '打開就能用，不用登入。你輸入的內容只在自己的瀏覽器裡處理，不會上傳。',
    origin: '原本是獨立網站 ToolNest，2027 年搬進來。',
    originLink: '看它的故事',
    others: '其他工具',
    breadcrumb: '目前位置',
    jump: '跳到工具',
    copy: '複製',
    copied: '已複製',
    copyFailed: '複製失敗，請手動選取',
  },
  en: {
    title: 'Tools',
    lead: 'Open and use, no sign-in. What you type is processed in your own browser and never uploaded.',
    origin: 'These used to be a separate site called ToolNest and moved here in 2027.',
    originLink: 'Read its story',
    others: 'Other tools',
    breadcrumb: 'Breadcrumb',
    jump: 'Jump to a tool',
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Copy failed, please select the text',
  },
} satisfies Record<Lang, Record<string, string>>;
