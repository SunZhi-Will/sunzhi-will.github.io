'use client'

import { useId, useState, type KeyboardEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Panel, springs, sun } from './sunKit';
import s from './bizPlan.module.css';

const STAGES = [
    { from: 1, to: 14, short: '驗證', name: '需求與市場驗證', ask: '這個問題真的存在，而且有人願意付錢嗎？', todo: '分析競品、找第一批目標客戶、訪談' },
    { from: 15, to: 30, short: 'MVP', name: 'MVP 開發', ask: '核心功能能不能獨立完成一件事？', todo: '完成核心功能、基本測試與安全檢查，招募早期使用者，準備上架' },
    { from: 31, to: 45, short: '發布', name: '正式發布', ask: '真實的使用與付費數據長什麼樣子？', todo: '建立數據追蹤、清楚的收費機制與客服管道' },
    { from: 46, to: 60, short: '優化', name: '產品最佳化', ask: '現在最大的流失點在哪裡？', todo: '依留存、啟用率、付費率與回饋，改善最大的那個問題' },
    { from: 61, to: 90, short: '成長', name: '成長與營收實驗', ask: '哪一個管道可以重複帶來使用者？', todo: '嘗試社群內容、KOL 合作、ASO、SEO 與小額廣告' },
];

/** 90 天依實際天數切成五段，一次看一段 */
export function BizPlan() {
    const [active, setActive] = useState(0);
    const id = useId();
    const reduce = useReducedMotion();
    const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const next = (active + step + STAGES.length) % STAGES.length;
        setActive(next);
        e.currentTarget.querySelectorAll('button')[next]?.focus();
    };

    return (
        <Panel title="90 天，每一段先回答什麼？">
            <div>
                <div className={s.bar} role="radiogroup" aria-label="選擇階段" onKeyDown={onKey}>
                    {STAGES.map((stage, i) => (
                        <button key={stage.from} type="button" role="radio" aria-checked={i === active} aria-label={`第 ${stage.from} 到 ${stage.to} 天，${stage.name}`} tabIndex={i === active ? 0 : -1} className={s.stage} style={{ flexGrow: stage.to - stage.from + 1 }} onClick={() => setActive(i)}>
                            {i === active && <motion.span layoutId={id} layoutDependency={active} className={`${s.thumb} ${sun.foil}`} style={{ borderRadius: 8 }} transition={reduce ? { duration: 0 } : springs.snappy} aria-hidden="true" />}
                            <span className={s.short}>{stage.short}</span>
                        </button>
                    ))}
                </div>
                <div className={`${s.axis} ${sun.num}`} aria-hidden="true"><span>第 1 天</span><span>第 90 天</span></div>
            </div>
            {/* 五段疊在同一格，面板高度固定為最長的那一段 */}
            <div className={s.stack} aria-live="polite">
                {STAGES.map((stage, i) => (
                    <div key={stage.from} className={s.detail} style={{ visibility: i === active ? 'visible' : 'hidden' }}>
                        <div className={`${s.days} ${sun.num}`}>第 {stage.from} 到 {stage.to} 天</div>
                        <div className={s.name}>{stage.name}</div>
                        <dl className={s.list}>
                            <dt>先回答</dt>
                            <dd className={s.ask}>{stage.ask}</dd>
                            <dt>要做的事</dt>
                            <dd>{stage.todo}</dd>
                        </dl>
                    </div>
                ))}
            </div>
            <div className={sun.small}>這是驗證節奏，不保證 90 天就會獲利。</div>
        </Panel>
    );
}
