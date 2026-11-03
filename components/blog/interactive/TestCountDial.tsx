'use client'

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Note, Slider, Stage } from './kit';
import { InteractiveFrame } from './InteractiveFrame';

const PRICE = 0.05;
const STOPS = [10, 20, 50, 100, 200, 500, 1000];
// 最高那根的高度（px）
const BAR = 96;

/** 測到這個次數時，大概是在做哪件事 */
const ZONES = [
    { upTo: 50, label: '確認功能能動', tone: 'bg-success' },
    { upTo: 200, label: '調 Prompt、比較模型', tone: 'bg-warning' },
    { upTo: 1000, label: '超過驗證想法的需要', tone: 'bg-danger' },
];

/** 假設每次 US$0.05：測試次數從 10 拉到 1,000，費用跟著放大 */
export function TestCountDial() {
    const [idx, setIdx] = useState(2);
    const count = STOPS[idx];
    const cost = count * PRICE;
    const zone = ZONES.find((z) => count <= z.upTo)!;

    return (
        <InteractiveFrame title="測幾次，花多少？" kicker="測試次數" hint="假設每次呼叫 US$0.05。拖動滑桿，看測試次數跟費用的關係。">
            <Stage className="p-4 sm:p-6">
                <div className="flex items-end justify-between gap-4">
                    <div>
                        <div className="text-xs font-bold text-fg-body">真實呼叫</div>
                        <div className="text-3xl font-black tabular-nums text-fg sm:text-4xl">{count.toLocaleString('en-US')} 次</div>
                    </div>
                    <div className="text-right">
                        <div className="text-xs font-bold text-fg-body">API 成本</div>
                        <motion.div key={count} initial={{ opacity: 0.4, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} className="text-3xl font-black tabular-nums text-fg sm:text-4xl">
                            US${cost % 1 ? cost.toFixed(2) : cost}
                        </motion.div>
                    </div>
                </div>
                {/* 每一格是一個刻度，高度跟著費用變（平方根刻度，10 次才看得到） */}
                <div className="mt-6 flex items-end gap-1.5 sm:gap-2">
                    {STOPS.map((n, i) => {
                        const z = ZONES.find((zz) => n <= zz.upTo)!;
                        return (
                            <div key={n} className="flex flex-1 flex-col items-center gap-1.5">
                                <motion.div
                                    className={`w-full rounded-t-md ${i <= idx ? z.tone : 'bg-fg/10'}`}
                                    initial={false}
                                    animate={{ height: Math.round(Math.sqrt(n / 1000) * BAR), opacity: i <= idx ? 1 : 0.6 }}
                                    transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                                />
                                <span className={`font-mono text-[10px] tabular-nums ${i === idx ? 'font-bold text-fg' : 'text-fg-body'}`}>{n}</span>
                            </div>
                        );
                    })}
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs font-bold text-fg">
                    <span className={`h-2.5 w-2.5 rounded-sm ${zone.tone}`} />
                    {zone.label}
                </div>
            </Stage>
            <Slider label="開發期間的真實呼叫次數" value={idx} min={0} max={STOPS.length - 1} onChange={setIdx} display={`${count.toLocaleString('en-US')} 次`} />
            <Note id={zone.label}>
                {count <= 50 ? (
                    <>
                        只是確認功能能不能動，<strong>幾十次真實推論</strong>，成本可能還不到一杯飲料。
                    </>
                ) : count <= 200 ? (
                    <>
                        調 Prompt、比較模型時次數會上升。用<strong>固定的測試案例</strong>比較，才不會越測越多。
                    </>
                ) : (
                    <>
                        測到上千次，通常已經超過驗證想法的需要。換成影片或高解析度圖片，單價還會高很多。
                    </>
                )}
            </Note>
        </InteractiveFrame>
    );
}
