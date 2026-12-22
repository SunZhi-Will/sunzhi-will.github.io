'use client'

import { useState } from 'react';
import { fmt, Panel, RangeField, RollNumber, Segment, sun } from './sunKit';
import s from './appIncome.module.css';

// 平台抽 15%；固定成本 US$45 以約 NT$1,450 計；下載過的人約 35% 每月還會打開
const KEEP = 0.85;
const FIXED = 1450;
const ACTIVE = 0.35;
const NET = { month: 150 * KEEP, year: (990 * KEEP) / 12 };
const COLS = 40;
const DOTS = 400;

/** 主元件：月收目標往回推要幾個人付費 */
export function AppIncome() {
    const [plan, setPlan] = useState<'month' | 'year'>('month');
    const [goal, setGoal] = useState(20000);
    const [rate, setRate] = useState(5);
    const pay = Math.ceil((goal + FIXED) / NET[plan]);
    const active = Math.ceil(pay / (rate / 100));
    const downloads = Math.ceil(active / ACTIVE);
    const lit = Math.round(DOTS * ACTIVE * (rate / 100));

    return (
        <Panel title={`每月賺 ${fmt(goal)} 元，要幾個人付費？`}>
            <Segment label="收費方式" value={plan} onChange={setPlan} options={[{ value: 'month', label: '月繳 150 元' }, { value: 'year', label: '年繳 990 元' }]} />
            <div className={s.result}>
                <div className={`${s.plate} ${sun.foil}`}>
                    <div className={s.big}><RollNumber value={pay} /></div>
                    <div className={s.unit}>人持續付費</div>
                </div>
                <dl className={s.chain}>
                    <div><dt>每月會打開的人</dt><dd><RollNumber value={active} /></dd></div>
                    <div><dt>累積下載</dt><dd><RollNumber value={downloads} /></dd></div>
                </dl>
            </div>
            <div>
                <svg viewBox={`0 0 ${COLS * 10} 100`} className={s.dots} role="img" aria-label={`每 400 次下載，約 ${lit} 人付費`}>
                    {Array.from({ length: DOTS }, (_, i) => <circle key={i} cx={(i % COLS) * 10 + 5} cy={Math.floor(i / COLS) * 10 + 5} r={i < lit ? 4 : 2.6} className={i < lit ? s.on : s.off} />)}
                </svg>
                <div className={sun.note} style={{ marginTop: 12 }}>每 400 次下載，大約 <strong>{lit} 個人</strong>付費</div>
            </div>
            <div className={sun.cols}>
                <RangeField label="每月想賺" display={`${fmt(goal)} 元`} value={goal} min={5000} max={60000} step={5000} onChange={setGoal} />
                <RangeField label="打開的人裡，付費比例" display={`${rate}%`} value={rate} min={1} max={10} onChange={setRate} />
            </div>
            <div className={sun.small}>已扣平台抽成 15% 與每月固定成本 1,450 元，並假設下載的人有 35% 每月會打開。稅、退款、退訂與 AI 用量沒有算進去。</div>
        </Panel>
    );
}
