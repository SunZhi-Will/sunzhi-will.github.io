'use client'

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { fmt, Panel, RangeField, RollNumber, springs, sun } from './sunKit';
import s from './bizFree.module.css';

// 200 位付費者，每人每月 NT$150
const REVENUE = 200 * 150;
// 兩條長條共用的刻度下限；成本超過它時，刻度跟著成本放大
const SCALE = 60000;

/** 付費收入固定，免費使用者的 AI 成本一直往上加 */
export function BizFree() {
    const [users, setUsers] = useState(5000);
    const [unit, setUnit] = useState(10);
    const reduce = useReducedMotion();
    const cost = users * unit;
    const net = REVENUE - cost;
    const scale = Math.max(SCALE, cost);
    const even = REVENUE / unit;
    const state = net > 0 ? '每月還賺' : net < 0 ? '每月倒虧' : '剛好打平';
    const bars = [
        { key: 'revenue', label: '付費收入', value: REVENUE, fill: sun.foil },
        { key: 'cost', label: '免費使用者的 AI 成本', value: cost, fill: s.cost },
    ];

    return (
        <Panel title="免費使用者越多，越賺還是越虧？">
            <div aria-live="polite">
                <div className={`${s.state} ${net < 0 ? s.loss : net > 0 ? s.gain : ''}`}>{state}</div>
                <div className={`${s.net} ${sun.num}`}>
                    {net < 0 && '−'}NT$<RollNumber value={Math.abs(net)} />
                </div>
            </div>
            <dl className={s.bars}>
                {bars.map((b) => (
                    <div key={b.key}>
                        <dt>{b.label}</dt>
                        <dd className={sun.num}>NT$<RollNumber value={b.value} /></dd>
                        <dd className={s.track} aria-hidden="true">
                            <motion.div className={`${s.fill} ${b.fill}`} initial={false} animate={{ width: `${(b.value / scale) * 100}%` }} transition={reduce ? { duration: 0 } : springs.gentle} />
                        </dd>
                    </div>
                ))}
            </dl>
            <div className={sun.note}>每人每月成本 NT${unit} 時，免費使用者{Number.isInteger(even) ? '' : '大約'} <strong>{fmt(even)} 人</strong>就打平，再多就虧</div>
            <div className={sun.cols}>
                <RangeField label="免費使用者" display={`${fmt(users)} 人`} value={users} min={0} max={10000} step={500} onChange={setUsers} />
                <RangeField label="每人每月 AI 成本" display={`NT$${unit}`} value={unit} min={1} max={20} onChange={setUnit} />
            </div>
            <div className={sun.small}>收入以 200 位付費者、每人每月 NT$150 計算。尚未扣平台抽成、主機與其他成本。</div>
        </Panel>
    );
}
