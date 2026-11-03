'use client'

import { C, Card, Mark, Sheet, Sticky, Title, css as s } from './slide';

const BILLS = [
    { name: '開發工具', example: 'Claude Code 這類工具', unit: '訂閱或用量', rot: -2, delay: 0.6 },
    { name: '產品 API 測試', example: '網站串接的生圖 API', unit: '每次呼叫', rot: 1.5, delay: 1.2 },
    { name: '部署與基礎設施', example: '主機、儲存、網域', unit: '月費或用量', rot: -1, delay: 1.8 },
];

/** 三張分開計費的帳單，最後貼上第四筆：時間 */
export function SlideThreeBills() {
    return (
        <Card tag="開發成本" n={4} total={6}>
            <Title>
                開發成本，<Mark delay={0.5}>有三張帳單</Mark>
            </Title>
            <div className="grid gap-5 sm:grid-cols-3 sm:gap-4">
                {BILLS.map((b) => (
                    <Sheet key={b.name} delay={b.delay} anim="pop" rot={b.rot}>
                        <div className="px-4 py-4">
                            <div className="text-base font-black sm:text-lg" style={{ borderBottom: `2px solid ${C.ink}`, paddingBottom: 6 }}>
                                {b.name}
                            </div>
                            <div className="pt-2 text-sm leading-relaxed">{b.example}</div>
                            <div className={`${s.mono} mt-3 flex justify-between text-[11px] tracking-[0.08em]`} style={{ color: C.ink2, borderTop: `1px dashed ${C.line}`, paddingTop: 6 }}>
                                <span>計費</span>
                                <span>{b.unit}</span>
                            </div>
                        </div>
                    </Sheet>
                ))}
            </div>
            <div className="flex justify-end">
                <Sticky rot={2} color={C.notePink} delay={2.8} className="max-w-[300px] text-lg sm:text-xl">
                    還有一筆，可能最貴：你投入的時間
                </Sticky>
            </div>
        </Card>
    );
}
