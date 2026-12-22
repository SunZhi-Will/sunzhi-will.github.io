'use client'

import { useState } from 'react';
import { Panel, Segment, sun } from './sunKit';
import s from './appTesters.module.css';

const STAGES = [
    { value: '100', name: '收到邀請', note: '收到邀請，不代表打開過' },
    { value: '80', name: '有在用', note: '有在用，還不知道願不願意付錢' },
    { value: '20', name: '會給回饋', note: '願意開口的人，最值得先約來聊' },
] as const;

// 固定的打散順序：名次小於人數的人亮起，所以小群一定包含在大群裡
const RANK = (() => {
    const rank = Array.from({ length: 100 }, (_, i) => i);
    let seed = 7;
    for (let i = rank.length - 1; i > 0; i--) {
        seed = (seed * 48271) % 2147483647;
        const j = seed % (i + 1);
        [rank[i], rank[j]] = [rank[j], rank[i]];
    }
    return rank;
})();

/** 一百個測試者裡，收到、在用、會回饋的各是幾個 */
export function AppTesters() {
    const [stage, setStage] = useState<(typeof STAGES)[number]['value']>('20');
    const current = STAGES.find((x) => x.value === stage)!;
    const count = Number(stage);

    return (
        <Panel title="一百個測試者，最後剩幾個會跟你說話？">
            <Segment
                label="測試者階段"
                value={stage}
                onChange={setStage}
                options={STAGES.map((x) => ({ value: x.value, label: <>{x.name} <span className={s.count}>{x.value}</span></> }))}
            />
            <div className={s.field} role="img" aria-label={`100 個人裡，${current.name}的有 ${count} 個`}>
                {RANK.map((rank, i) => (
                    <svg key={i} viewBox="0 0 16 20" className={rank < count ? s.on : s.off} aria-hidden="true">
                        <circle cx="8" cy="5.5" r="4.5" />
                        <path d="M0.5 20v-2a7.5 6.5 0 0 1 15 0v2z" />
                    </svg>
                ))}
            </div>
            <div className={sun.note} aria-live="polite">{current.note}</div>
        </Panel>
    );
}
