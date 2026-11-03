'use client'

import { C, Card, Hand, Strike, Title, css as s, d } from './slide';

const EXTRAS = ['會員', '點數', '模型切換', '圖片編輯', '歷史紀錄', '社群分享'];

/** 功能越加越多，紅筆一個個劃掉，只留下核心流程 */
export function SlideFeatureCreep() {
    return (
        <Card tone="desk" tag="MVP" n={5} total={6}>
            <Title>
                第一版，<span style={{ color: C.goldLight }}>先只做一件事</span>
            </Title>
            <div className={`${s.slideL} flex items-center gap-3 rounded-md px-4 py-3`} style={{ ...d(0.5), background: C.night2, border: `1.5px solid ${C.goldLight}` }}>
                <span className={`${s.mono} text-[11px] tracking-[0.14em]`} style={{ color: C.goldLight }}>
                    核心
                </span>
                <span className="text-lg font-black sm:text-xl">輸入描述 → 生成圖片</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
                {EXTRAS.map((x, i) => (
                    <span key={x} className={`${s.fade} rounded-md px-3 py-1.5 text-base font-bold sm:text-lg`} style={{ ...d(1 + i * 0.25), background: C.night2, border: '1px solid #3a3328', color: C.nightSub }}>
                        <Strike delay={2.8 + i * 0.25} color="#f87171">
                            {x}
                        </Strike>
                    </span>
                ))}
            </div>
            <div className={`${s.fade} ${s.mono} text-xs tracking-[0.08em] sm:text-sm`} style={{ ...d(4.6), color: C.nightSub }}>
                技術可行 ≠ 效果可用 ≠ 有人願意付費
            </div>
            <Hand delay={5.2} color={C.goldLight} className="text-right text-lg sm:text-2xl">
                先確認有沒有人需要，再加功能。
            </Hand>
        </Card>
    );
}
