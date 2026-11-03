'use client'

import { C, Card, Hand, Mark, Sheet, Stamp, Title, css as s, d } from './slide';

const STEPS = ['請 AI 改功能', '執行網站', '按下生成', '看結果'];
const LOG = [
    { time: '10:02', what: '改生成按鈕的位置', delay: 2.2 },
    { time: '10:06', what: '改載入動畫', delay: 2.6 },
    { time: '10:11', what: '改歷史紀錄頁面', delay: 3.0 },
    { time: '10:15', what: '改錯誤提示訊息', delay: 3.4 },
];

/** Vibe Coding 的循環：每轉一圈都按一次生成，紀錄上四筆都跟模型無關 */
export function SlideVibeLoop() {
    return (
        <Card tag="開發的循環" n={2} total={6}>
            <Title>
                每轉一圈，<Mark delay={0.5}>就付一次</Mark>
            </Title>
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-3">
                {STEPS.map((step, i) => (
                    <span key={step} className="flex items-center gap-1.5">
                        <span
                            className={`${s.slideL} inline-block rounded-md px-2.5 py-1.5 text-sm font-bold sm:text-base`}
                            style={{ ...d(0.6 + i * 0.3), background: C.card, border: `1.5px solid ${step === '按下生成' ? C.red : C.line}`, color: step === '按下生成' ? C.red : C.ink }}
                        >
                            {step}
                        </span>
                        <span className={`${s.fade} text-sm font-bold`} style={{ ...d(0.8 + i * 0.3), color: C.ink2 }} aria-hidden="true">
                            {i < STEPS.length - 1 ? '→' : '↺'}
                        </span>
                    </span>
                ))}
            </div>
            <div className="grid items-start gap-6 sm:grid-cols-[1fr_220px]">
                <Sheet delay={1.9} anim="fade" className="relative">
                    <div className="px-4 py-3 sm:px-5">
                        <div className={`${s.mono} mb-1 text-[11px] tracking-[0.12em]`} style={{ color: C.ink2 }}>
                            今天的 API 呼叫紀錄
                        </div>
                        {LOG.map((r) => (
                            <div key={r.time} className={`${s.fade} flex items-baseline justify-between gap-3 py-1.5 text-sm sm:text-base`} style={{ ...d(r.delay), borderTop: `1px solid ${C.line}` }}>
                                <span>
                                    <span className={`${s.mono} mr-3 text-xs`} style={{ color: C.ink2 }}>
                                        {r.time}
                                    </span>
                                    {r.what}
                                </span>
                                <span className={`${s.mono} font-bold tabular-nums`}>US$0.05</span>
                            </div>
                        ))}
                    </div>
                    <div className="absolute -top-4 right-4">
                        <Stamp delay={4.2} rot={7} className="whitespace-nowrap text-sm sm:text-base">
                            跟模型無關
                        </Stamp>
                    </div>
                </Sheet>
                <div className="flex flex-col gap-3">
                    <Hand delay={4.8} color={C.red} className="text-lg sm:text-xl">
                        這四次，都可以用 Mock 測
                    </Hand>
                    <Hand delay={5.4} color={C.ink2} className="text-base sm:text-lg">
                        一天轉 40 圈，就是 US$2
                    </Hand>
                </div>
            </div>
        </Card>
    );
}
