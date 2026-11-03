'use client'

import { C, Card, Hand, Mark, Sticky, Title } from './slide';

/** 收尾：兩行大字，貼上那個要先問自己的問題 */
export function SlideClosingIdeas() {
    return (
        <Card tag="最後" n={6} total={6}>
            <div className="flex flex-1 flex-col justify-center gap-6 sm:gap-8">
                <Title delay={0.2} size="text-[26px] sm:text-[40px]">
                    用負擔得起的成本，
                    <br />
                    <Mark delay={1.1}>驗證更多想法</Mark>。
                </Title>
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <Sticky rot={-2} delay={1.9} className="max-w-[320px] text-lg sm:text-xl">
                        先問：我到底需要測試多少次，才能知道這個想法有沒有機會？
                    </Sticky>
                    <Hand delay={2.6} color={C.ink2} className="self-end whitespace-nowrap text-lg sm:text-xl">
                        謝上智 Sun
                    </Hand>
                </div>
            </div>
        </Card>
    );
}
