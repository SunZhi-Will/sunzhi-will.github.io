'use client'

import { useState } from 'react';
import { Panel, Segment, sun } from './sunKit';
import s from './bizStay.module.css';

const DATA = { month: { ai: 6.1, other: 9.5 }, year: { ai: 21.1, other: 30.7 } };

/** 100 份付費訂閱，一年後還剩幾份：AI App 與其他 App */
export function BizStay() {
    const [plan, setPlan] = useState<keyof typeof DATA>('month');
    const groups = [{ key: 'ai', label: 'AI App', value: DATA[plan].ai }, { key: 'other', label: '非 AI App', value: DATA[plan].other }];
    return (
        <Panel title="100 份訂閱，一年後還剩幾份？">
            <Segment label="訂閱方式" value={plan} onChange={setPlan} options={[{ value: 'month', label: '月訂閱' }, { value: 'year', label: '年訂閱' }]} />
            <div className={s.pair}>
                {groups.map((g) => (
                    <div key={g.key}>
                        <div className={s.label}>{g.label}</div>
                        <div className={`${s.big} ${sun.num}`}>{g.value}%</div>
                        <svg viewBox="0 0 100 100" className={s.dots} aria-hidden="true">
                            {Array.from({ length: 100 }, (_, i) => <circle key={i} cx={(i % 10) * 10 + 5} cy={Math.floor(i / 10) * 10 + 5} r="3.6" className={i < Math.round(g.value) ? s.on : s.off} />)}
                        </svg>
                    </div>
                ))}
            </div>
            <div className={sun.note}>不管哪一種，<strong>大部分訂閱都撐不到一年</strong>，AI App 停得更快</div>
            <div className={sun.small}>亮起的點是四捨五入後的份數。資料來源：RevenueCat 2026 年報告。這是觀察到的現象，不代表加了 AI 就會讓人退訂。</div>
        </Panel>
    );
}
