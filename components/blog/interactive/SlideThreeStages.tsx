'use client'

import { C, Card, Hand, Mark, Sheet, Stamp, Title, css as s } from './slide';

const STAGES = [
    { no: '第一階段', name: '流程能不能跑', how: '模擬資料：介面、操作、儲存、錯誤處理', budget: 'US$0', color: C.green, delay: 0.6 },
    { no: '第二階段', name: '少量呼叫真實模型', how: '固定測試案例：格式、品質、延遲', budget: '上限 US$5～20', color: C.gold, delay: 1.4 },
    { no: '第三階段', name: '少量真實使用者', how: '每人固定次數，整體預算上限', budget: '總預算封頂', color: C.red, delay: 2.2 },
];

/** 三個階段並排，每張蓋上這一段的預算 */
export function SlideThreeStages() {
    return (
        <Card tag="測試三階段" n={3} total={6}>
            <Title>
                先定上限，<Mark delay={0.5}>再開始測</Mark>
            </Title>
            <div className="grid gap-5 sm:grid-cols-3 sm:gap-4">
                {STAGES.map((st) => (
                    <Sheet key={st.no} delay={st.delay} anim="slideL" className="relative">
                        <div className="flex h-full flex-col gap-2 px-4 pb-5 pt-4">
                            <span className={`${s.mono} text-[11px] tracking-[0.14em]`} style={{ color: C.ink2 }}>
                                {st.no}
                            </span>
                            <span className="text-lg font-black leading-snug">{st.name}</span>
                            <span className="text-sm leading-relaxed" style={{ color: C.ink2 }}>
                                {st.how}
                            </span>
                            <span className="mt-2">
                                <Stamp delay={st.delay + 0.6} rot={-5} color={st.color} className="whitespace-nowrap text-sm sm:text-base">
                                    {st.budget}
                                </Stamp>
                            </span>
                        </div>
                    </Sheet>
                ))}
            </div>
            <Hand delay={3.6} color={C.ink2} className="text-right text-lg sm:text-2xl">
                不要等帳單出來，才知道自己測了太多次。
            </Hand>
        </Card>
    );
}
