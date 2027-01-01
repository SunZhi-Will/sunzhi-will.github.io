'use client'

import { useState, type CSSProperties } from 'react';
import type { Lang } from '@/types';
import { Band, BandTitle, Choice, type ToolProps } from './ui';
import { formatResult, UNITS, type UnitType } from './units';

const COPY = {
  'zh-TW': { title: '單位換算', type: '單位類型', weight: '重量', length: '長度', volume: '體積', value: '數值', from: '從', to: '換成', invalid: '請輸入有效的數字' },
  en: { title: 'Unit Converter', type: 'Unit type', weight: 'Weight', length: 'Length', volume: 'Volume', value: 'Value', from: 'From', to: 'To', invalid: 'Please enter a valid number' },
} satisfies Record<Lang, unknown>;

const ARROW = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2314245C' stroke-width='3'%3E%3Cpath d='M5 9l7 7 7-7'/%3E%3C/svg%3E")`;

export function UnitConverter({ lang, solo, top }: ToolProps) {
  const copy = COPY[lang];
  const [type, setType] = useState<UnitType>('weight');
  const [value, setValue] = useState('1');
  const [fromId, setFromId] = useState('kg');
  const [toId, setToId] = useState('catty');

  const units = UNITS[type];
  const from = units.find((unit) => unit.id === fromId) ?? units[0];
  const to = units.find((unit) => unit.id === toId) ?? units[1];
  const amount = value.trim() === '' ? NaN : Number(value);
  const valid = Number.isFinite(amount);

  const changeType = (next: UnitType) => {
    setType(next);
    setFromId(UNITS[next][0].id);
    setToId(UNITS[next][1].id);
  };

  const result = valid ? formatResult((amount * from.factor) / to.factor) : '';
  // 數字越長字越小，左右兩邊都不會撐出畫面
  const fit = (length: number) => ({ '--n': Math.max(length, 2) }) as CSSProperties;
  const DIGITS = 'font-semibold leading-none tracking-[-0.04em] text-[length:min(9rem,calc(140vw/var(--n)))] lg:text-[length:min(10.5rem,calc(56vw/var(--n)),calc(50rem/var(--n)))]';

  const select = (label: string, current: string, onChange: (id: string) => void) => (
    <label className="mt-5 block w-fit max-w-full">
      <span className="sr-only">{label}</span>
      <select value={current} onChange={(e) => onChange(e.target.value)} className="h-12 max-w-full cursor-pointer appearance-none rounded-none border-0 border-b-[3px] border-current bg-transparent bg-[length:1.1rem] bg-[right_0_center] bg-no-repeat py-0 pl-0 pr-8 text-2xl font-semibold text-current md:text-3xl" style={{ backgroundImage: ARROW }}>
        {units.map((unit) => <option key={unit.id} value={unit.id} className="bg-white text-base text-zinc-950">{unit.name[lang]}</option>)}
      </select>
    </label>
  );

  return (
    <Band slug="unit-converter" solo={solo} top={top}>
      <div className={`flex flex-wrap items-center justify-between gap-x-10 gap-y-3 ${top ? 'mt-10' : ''}`}>
        <BandTitle slug="unit-converter" solo={solo} className="text-2xl font-semibold tracking-tight md:text-3xl">{copy.title}</BandTitle>
        <Choice label={copy.type} options={(['weight', 'length', 'volume'] as const).map((id) => ({ id, label: copy[id] }))} value={type} onChange={changeType} />
      </div>
      <div className="mt-12 grid gap-8 md:mt-20 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-12">
        <div className="min-w-0">
          <label className="block">
            <span className="sr-only">{copy.value}</span>
            <input type="number" inputMode="decimal" step="any" value={value} onChange={(e) => setValue(e.target.value)} onFocus={(e) => e.target.select()} style={fit(value.length)} className={`${DIGITS} block h-[1.1em] w-full border-0 !outline-none focus:shadow-[inset_0_-3px_0_var(--ink)] lg:h-[11rem] bg-transparent p-0 text-current [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`} />
          </label>
          {select(copy.from, from.id, setFromId)}
        </div>
        <span aria-hidden="true" className="text-6xl font-semibold leading-none lg:flex lg:h-[11rem] lg:items-center lg:text-8xl">=</span>
        <div className="min-w-0">
          <p aria-live="polite" className="flex min-h-[3rem] items-center lg:h-[11rem]">
            {valid
              ? <output data-result style={fit(result.length)} className={DIGITS}>{result}</output>
              : <span className="text-2xl font-semibold">{copy.invalid}</span>}
          </p>
          {select(copy.to, to.id, setToId)}
        </div>
      </div>
    </Band>
  );
}
