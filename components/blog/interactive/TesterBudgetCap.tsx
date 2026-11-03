'use client'

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Note, Slider, Stage } from './kit';
import { InteractiveFrame } from './InteractiveFrame';

const PRICE = 0.05;
const CAP = 20;
// 每人固定 10 次；不限次數時，假設有人連續按、平均每人 40 次
const LIMITED = 10;
const UNLIMITED = 40;
const SCALE = 60;

const pct = (v: number) => `${Math.min(100, (v / SCALE) * 100)}%`;

/** 邀請使用者測試：每人固定次數 vs. 不限次數，對照整體預算上限 */
export function TesterBudgetCap() {
    const [people, setPeople] = useState(15);
    const limited = people * LIMITED * PRICE;
    const unlimited = people * UNLIMITED * PRICE;
    const over = limited > CAP;

    return (
        <InteractiveFrame title="使用者不用付費，開發者還是要付" kicker="預算上限" hint="每次呼叫 US$0.05，整體預算上限 US$20。拖動滑桿，增加邀請的測試人數。">
            <Stage className="space-y-5 p-4 sm:p-6">
                <Bar label={`每人固定 ${LIMITED} 次`} value={limited} tone={over ? 'bg-danger' : 'bg-success'} />
                <Bar label={`不限次數（平均每人 ${UNLIMITED} 次）`} value={unlimited} tone="bg-danger/70" />
                <div className="flex items-center gap-2 text-[11px] font-bold text-fg">
                    <span className="h-3 w-[2px] bg-fg" />
                    黑線是整體預算上限 US$20
                </div>
            </Stage>
            <Slider label="邀請的測試人數" value={people} min={5} max={60} step={5} onChange={setPeople} display={`${people} 人`} />
            <Note id={over ? 'over' : unlimited > CAP ? 'cap' : 'ok'}>
                {over ? (
                    <>
                        {people} 人各 10 次就超過 US$20。到了上限就先暫停，<strong>看完回饋再決定要不要加預算</strong>。
                    </>
                ) : unlimited > CAP ? (
                    <>
                        每人 10 次只要 US${limited.toFixed(2)}；不限次數的話是 US${unlimited.toFixed(2)}，<strong>已經超過上限</strong>。
                    </>
                ) : (
                    <>
                        人數少的時候兩種都在預算內，差別要等人變多才看得出來。
                    </>
                )}
            </Note>
        </InteractiveFrame>
    );
}

function Bar({ label, value, tone }: { label: string; value: number; tone: string }) {
    return (
        <div>
            <div className="mb-1.5 flex items-baseline justify-between gap-2 text-xs font-bold text-fg">
                <span>{label}</span>
                <span className="tabular-nums">US${value.toFixed(2)}</span>
            </div>
            <div className="relative h-4">
                <div className="absolute inset-0 overflow-hidden rounded-full bg-fg/10">
                    <motion.div className={`h-full rounded-full ${tone}`} initial={false} animate={{ width: pct(value) }} transition={{ type: 'spring', stiffness: 140, damping: 22 }} />
                </div>
                {/* 預算上限 */}
                <div className="absolute -bottom-1 -top-1 w-[2px] bg-fg" style={{ left: pct(CAP) }} />
            </div>
        </div>
    );
}
