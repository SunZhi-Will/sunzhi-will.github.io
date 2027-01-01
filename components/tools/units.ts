import type { Lang } from '@/types';

export type UnitType = 'weight' | 'length' | 'volume';
// factor：換成這一類的基本單位（公斤、公尺、公升）要乘多少
export const UNITS: Record<UnitType, Array<{ id: string; factor: number; name: Record<Lang, string> }>> = {
  weight: [
    { id: 'kg', factor: 1, name: { 'zh-TW': '公斤 (kg)', en: 'Kilogram (kg)' } },
    { id: 'g', factor: 0.001, name: { 'zh-TW': '公克 (g)', en: 'Gram (g)' } },
    { id: 'catty', factor: 0.6, name: { 'zh-TW': '台斤', en: 'Taiwanese catty' } },
    { id: 'lb', factor: 0.45359237, name: { 'zh-TW': '磅 (lb)', en: 'Pound (lb)' } },
    { id: 'oz', factor: 0.028349523125, name: { 'zh-TW': '盎司 (oz)', en: 'Ounce (oz)' } },
  ],
  length: [
    { id: 'm', factor: 1, name: { 'zh-TW': '公尺 (m)', en: 'Meter (m)' } },
    { id: 'cm', factor: 0.01, name: { 'zh-TW': '公分 (cm)', en: 'Centimeter (cm)' } },
    { id: 'mm', factor: 0.001, name: { 'zh-TW': '公釐 (mm)', en: 'Millimeter (mm)' } },
    { id: 'km', factor: 1000, name: { 'zh-TW': '公里 (km)', en: 'Kilometer (km)' } },
    { id: 'in', factor: 0.0254, name: { 'zh-TW': '英吋 (in)', en: 'Inch (in)' } },
    { id: 'ft', factor: 0.3048, name: { 'zh-TW': '英呎 (ft)', en: 'Foot (ft)' } },
  ],
  volume: [
    { id: 'L', factor: 1, name: { 'zh-TW': '公升 (L)', en: 'Liter (L)' } },
    { id: 'mL', factor: 0.001, name: { 'zh-TW': '毫升 (mL)', en: 'Milliliter (mL)' } },
    { id: 'm3', factor: 1000, name: { 'zh-TW': '立方公尺 (m³)', en: 'Cubic meter (m³)' } },
    { id: 'gal', factor: 3.785411784, name: { 'zh-TW': '美制加侖 (gal)', en: 'US gallon (gal)' } },
  ],
};

// 顯示最多 8 位有效數字，去掉浮點誤差留下的尾巴
export const formatResult = (value: number) => new Intl.NumberFormat('en-US', { maximumSignificantDigits: 8 }).format(value);
