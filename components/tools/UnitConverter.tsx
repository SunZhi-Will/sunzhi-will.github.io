'use client'

import { useState } from 'react';
import type { Lang } from '@/types';
import { Choice, FIELD, LABEL } from './ui';
import { formatResult, UNITS, type UnitType } from './units';

const COPY = {
  'zh-TW': { type: '單位類型', weight: '重量', length: '長度', volume: '體積', value: '數值', from: '從', to: '換成', invalid: '請輸入有效的數字' },
  en: { type: 'Unit type', weight: 'Weight', length: 'Length', volume: 'Volume', value: 'Value', from: 'From', to: 'To', invalid: 'Please enter a valid number' },
} satisfies Record<Lang, unknown>;

export function UnitConverter({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const [type, setType] = useState<UnitType>('weight');
  const [value, setValue] = useState('1');
  const [fromId, setFromId] = useState('kg');
  const [toId, setToId] = useState('g');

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

  const select = (label: string, current: string, onChange: (id: string) => void) => (
    <label className={LABEL}>
      {label}
      <select value={current} onChange={(e) => onChange(e.target.value)} className={`${FIELD} mt-2 h-12`}>
        {units.map((unit) => <option key={unit.id} value={unit.id}>{unit.name[lang]}</option>)}
      </select>
    </label>
  );

  return (
    <div className="max-w-4xl">
      <Choice label={copy.type} options={(['weight', 'length', 'volume'] as const).map((id) => ({ id, label: copy[id] }))} value={type} onChange={changeType} />
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <label className={LABEL}>
          {copy.value}
          <input type="number" inputMode="decimal" step="any" value={value} onChange={(e) => setValue(e.target.value)} className={`${FIELD} mt-2 h-12`} />
        </label>
        {select(copy.from, from.id, setFromId)}
        {select(copy.to, to.id, setToId)}
      </div>
      <div aria-live="polite" className="mt-12 border-t border-white/10 pt-8">
        {valid ? (
          <>
            <p className="text-lg text-zinc-200">{formatResult(amount)} {from.name[lang]} =</p>
            <p className="mt-2 text-5xl font-semibold tracking-tight text-white [overflow-wrap:anywhere] md:text-7xl">{formatResult((amount * from.factor) / to.factor)}</p>
            <p className="mt-2 text-lg text-zinc-200">{to.name[lang]}</p>
          </>
        ) : (
          <p className="text-lg text-zinc-200">{copy.invalid}</p>
        )}
      </div>
    </div>
  );
}
