'use client'

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Panel, RangeField, RollNumber, springs, sun } from './sunKit';
import s from './appSplit.module.css';

const PRICE = 990;
const FEE = 148.5;
const NEED = 20000 + 1450;

/** 一筆年費分給平台、推薦的人和自己，換算每個月要賣幾份 */
export function AppSplit() {
    const [pct, setPct] = useState(20);
    const reduce = useReducedMotion();
    const referrer = (PRICE * pct) / 100;
    const keep = PRICE - FEE - referrer;
    // 顯示用整數，三份相加必為 990
    const fee = Math.round(FEE);
    const ref = Math.round(referrer);
    const parts = [
        { key: 'keep', label: '你留下', value: PRICE - fee - ref, width: keep / PRICE },
        { key: 'ref', label: '推薦的人', value: ref, width: referrer / PRICE },
        { key: 'fee', label: '平台', value: fee, width: FEE / PRICE },
    ];
    return (
        <Panel title="別人幫你賣一份 990 元年繳，你拿多少？">
            <div className={s.bar} aria-hidden="true">
                {parts.map((p) => <motion.div key={p.key} className={`${s[p.key]} ${p.key === 'keep' ? sun.foil : ''}`} initial={false} animate={{ width: `${p.width * 100}%` }} transition={reduce ? { duration: 0 } : springs.gentle} />)}
            </div>
            <dl className={s.parts}>
                {parts.map((p) => <div key={p.key}><dt><span className={`${s.key} ${s[p.key]}`} aria-hidden="true" />{p.label}</dt><dd><RollNumber value={p.value} /> 元</dd></div>)}
            </dl>
            <RangeField label="分給推薦的人" display={`${pct}%`} value={pct} min={0} max={50} step={5} onChange={setPct} />
            <div className={sun.note}>如果全靠推薦，每個月要新賣出 <strong>{Math.ceil(NEED / keep)} 份</strong>年繳，才等於月收兩萬</div>
        </Panel>
    );
}
