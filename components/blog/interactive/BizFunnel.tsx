'use client'

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { fmt, Panel, RangeField, RollNumber, springs, sun } from './sunKit';
import s from './bizFunnel.module.css';

const DOWNLOADS = 10000;
const ACTIVE = 3000;
const PRICE = 150;

/** 一萬次下載，最後剩多少人付錢 */
export function BizFunnel() {
    const [rate, setRate] = useState(5);
    const reduce = useReducedMotion();
    const pay = Math.round((ACTIVE * rate) / 100);
    const rows = [
        { key: 'down', label: '累計下載', value: DOWNLOADS, unit: '次' },
        { key: 'active', label: '每月會打開', value: ACTIVE, unit: '人' },
        { key: 'pay', label: '每月付費', value: pay, unit: '人' },
    ];
    return (
        <Panel title="一萬次下載，最後變成多少收入？">
            <div className={s.rows}>
                {rows.map((r) => (
                    <div key={r.key}>
                        <div className={s.head}><span>{r.label}</span><span><RollNumber value={r.value} /> {r.unit}</span></div>
                        <div className={s.track} aria-hidden="true">
                            <motion.div className={`${s.bar} ${r.key === 'pay' ? s.pay : ''}`} initial={false} animate={{ width: `${(r.value / DOWNLOADS) * 100}%` }} transition={reduce ? { duration: 0 } : springs.gentle} />
                        </div>
                    </div>
                ))}
            </div>
            <div className={`${s.plate} ${sun.foil}`}>
                <span>每月訂閱營收</span>
                <span className={s.big}>NT$<RollNumber value={pay * PRICE} /></span>
            </div>
            <RangeField label="會打開的人裡，付費比例" display={`${rate}%`} value={rate} min={1} max={10} onChange={setRate} />
            <div className={sun.small}>示意數據：月費 {PRICE} 元，每月 {fmt(ACTIVE)} 人會打開。尚未扣平台抽成與營運成本。</div>
        </Panel>
    );
}
