'use client'

import { useState } from 'react';
import { fmt, Panel, RangeField, RollNumber, sun } from './sunKit';
import s from './bizAds.module.css';

// 假設每位每日活躍使用者一天看 2 次廣告，一個月以 30 天計
const PER_DAY = 2;
const DAYS = 30;
const GOAL = 20000;

/** 用每日活躍使用者和 eCPM 估一個月的廣告收入 */
export function BizAds() {
    const [dau, setDau] = useState(2000);
    const [ecpm, setEcpm] = useState(60);
    const views = dau * PER_DAY * DAYS;
    const income = (views / 1000) * ecpm;
    const gap = GOAL - income;

    return (
        <Panel title="靠廣告，一個月能收多少？">
            <div className={s.result}>
                <div className={`${s.plate} ${sun.foil}`}>
                    <div className={s.unit}>每月廣告收入（NT$）</div>
                    <div className={s.big}><RollNumber value={income} /></div>
                </div>
                <dl className={s.views}>
                    <dt>每月廣告曝光次數</dt>
                    <dd><RollNumber value={views} /></dd>
                </dl>
            </div>
            <div className={sun.note} aria-live="polite">
                {gap > 0 && <>離每月 NT$20,000 還差 <strong>NT${fmt(gap)}</strong></>}
                {gap === 0 && <strong>剛好達到每月 NT$20,000</strong>}
                {gap < 0 && <>已經超過每月 NT$20,000，多出 <strong>NT${fmt(-gap)}</strong></>}
            </div>
            <div className={sun.cols}>
                <RangeField label="每日活躍使用者" display={`${fmt(dau)} 人`} value={dau} min={500} max={20000} step={500} onChange={setDau} />
                <RangeField label="eCPM（每千次曝光收入）" display={`NT$${ecpm}`} value={ecpm} min={20} max={120} step={10} onChange={setEcpm} />
            </div>
            <div className={sun.small}>以每人每天看 {PER_DAY} 次廣告、一個月 {DAYS} 天計算。eCPM 是假設情境，不是台灣市場的實際平均。</div>
        </Panel>
    );
}
