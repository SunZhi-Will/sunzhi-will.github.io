'use client'

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Panel, RangeField, springs, sun } from './sunKit';
import s from './appReview.module.css';

// 橫軸以天為單位：0 是 12/22，19 是 1/10；假期估計到 1/4（第 13 天）
const DAYS = 19;
const HOLIDAY_END = 13;
const at = (day: number) => `${(day / DAYS) * 100}%`;
const date = (day: number) => (day <= 9 ? `12/${22 + day}` : `1/${day - 9}`);

/** 送審日往後移，等待和修 bug 重疊的天數就變少 */
export function AppReview() {
    const [start, setStart] = useState(0);
    const reduce = useReducedMotion();
    const overlap = DAYS - start;
    const note = overlap ? `等待和修 bug 重疊 ${overlap} 天` : '還沒開始排隊';

    return (
        <Panel title="晚幾天送審，會少掉什麼？">
            <div role="img" aria-label={`12/22 到 1/10 的時間軸，12/22 到 1/4 是歐美假期（群組估計）。送審日 ${date(start)}，${note}`}>
                <div className={s.chart}>
                    <div className={s.holiday} style={{ width: at(HOLIDAY_END) }} />
                    <div className={s.holidayLabel}>歐美假期（群組估計）</div>
                    <div className={s.lane}>
                        <div className={s.laneName}>繼續修 bug</div>
                        <div className={s.track}><div className={s.fix} /></div>
                    </div>
                    <div className={s.lane}>
                        <div className={s.laneName}>排隊等審核</div>
                        <div className={s.track}>
                            <motion.div className={`${s.wait} ${sun.foil}`} initial={false} animate={{ left: at(start) }} transition={reduce ? { duration: 0 } : springs.gentle} />
                        </div>
                    </div>
                </div>
                <div className={`${s.axis} ${sun.num}`}>
                    <span className={s.first}>12/22</span>
                    <span className={s.mid} style={{ left: at(HOLIDAY_END) }}>1/4</span>
                    <span className={s.last}>1/10</span>
                </div>
            </div>
            <RangeField label="哪天送審" display={date(start)} value={start} min={0} max={DAYS} onChange={setStart} />
            <div>
                <div className={sun.note} aria-live="polite"><strong>{note}</strong></div>
                <div className={sun.small}>這只是時間的重疊，不是預估的過審日</div>
            </div>
        </Panel>
    );
}
