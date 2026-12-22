'use client'

import { useState } from 'react';
import { Panel, RollNumber, Segment, sun } from './sunKit';
import s from './bizSupply.module.css';

const APPS = { y2022: 2000, y2026: 14700 };
const COLS = 21;
const DOTS = APPS.y2026 / 100;
// 你的 App 放在前 20 個點裡，兩個年份都看得到
const MINE = 10;

/** 每個點是 100 款新 App：同樣的版面，你的那一款旁邊多了多少人 */
export function BizSupply() {
    const [year, setYear] = useState<keyof typeof APPS>('y2022');
    const shown = APPS[year] / 100;
    return (
        <Panel title="你的 App 上架那個月，旁邊有多少新 App？">
            <Segment label="年份" value={year} onChange={setYear} options={[{ value: 'y2022', label: '2022 年初' }, { value: 'y2026', label: '2026 年初' }]} />
            <div>
                <div className={s.big}><RollNumber value={APPS[year]} /></div>
                <div className={s.unit}>款訂閱型 App，在一個月內新推出</div>
            </div>
            <svg viewBox={`0 0 ${COLS * 10} 70`} className={s.dots} role="img" aria-label={`每個點代表 100 款，共 ${shown} 個點`}>
                {Array.from({ length: DOTS }, (_, i) => <circle key={i} cx={(i % COLS) * 10 + 5} cy={Math.floor(i / COLS) * 10 + 5} r={i === MINE ? 4.4 : 3} className={i === MINE ? s.mine : i < shown ? s.on : s.off} />)}
            </svg>
            <div className={sun.note}><span className={s.key} aria-hidden="true" />你的 App 在這裡。{year === 'y2022' ? '切到 2026 年，看看旁邊變成怎樣' : <>新 App 變成 <strong>7 倍多</strong>，使用者一天還是只有 24 小時</>}</div>
            <div className={sun.small}>每個點代表 100 款。數字為約數，資料來源：RevenueCat 2026 年報告。</div>
        </Panel>
    );
}
