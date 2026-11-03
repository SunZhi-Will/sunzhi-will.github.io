'use client'

import { C, Card, Hand, Mark, Phone, Sticky, Title, Typed, css as s, d } from './slide';

const TURNS: { me: boolean; text: string; delay: number }[] = [
    { me: true, text: '你那個生圖的 API 是從哪裡來的？', delay: 0.6 },
    { me: false, text: '透過 MuleRouter 串接', delay: 1.4 },
    { me: true, text: 'OAO，這樣會很燒錢嗎？', delay: 2.4 },
    { me: false, text: '有人呼叫就根據點數扣錢，等於把成本轉嫁給使用者', delay: 3.2 },
    { me: true, text: '哈哈，主要是你自己測試呢？', delay: 5.2 },
    { me: false, text: '我測試就還行，沒有太大量使用', delay: 6.0 },
];

/** 開場：那段很短的聊天，右邊兩張便利貼把「誰付錢」分成上線後與測試時 */
export function SlideMuleChat() {
    return (
        <Card tag="那天的聊天" n={1} total={6}>
            <Title>
                有人用才扣點，<Mark delay={0.5}>那測試呢？</Mark>
            </Title>
            <div className="grid items-center gap-9 sm:grid-cols-[250px_1fr]">
                <Phone title="私訊" delay={0.2} className="mx-auto w-full max-w-[270px]" height={420}>
                    <div className="absolute inset-0 flex flex-col justify-end gap-2.5 px-3 pb-4 pt-3">
                        {TURNS.map((t, i) =>
                            t.me ? (
                                <div key={i} className={`${s.slideR} max-w-[86%] self-end px-3 py-2 text-[13.5px] font-medium leading-normal text-white`} style={{ ...d(t.delay), background: C.ink, borderRadius: '16px 16px 4px 16px' }}>
                                    {t.text}
                                </div>
                            ) : (
                                <div key={i} className={`${s.slideL} max-w-[86%] self-start px-3 py-2 text-[13.5px] leading-normal`} style={{ ...d(t.delay), background: C.paper2, color: C.ink, borderRadius: '16px 16px 16px 4px' }}>
                                    <Typed text={t.text} delay={t.delay} cps={28} />
                                </div>
                            ),
                        )}
                    </div>
                </Phone>

                <div className="flex flex-col gap-5">
                    <Sticky rot={-2} color={C.noteGreen} delay={3.9} className="max-w-[320px] text-lg sm:text-xl">
                        上線後：使用者按一次，扣一次點數
                    </Sticky>
                    <Sticky rot={1.5} color={C.notePink} delay={6.9} className="ml-auto max-w-[320px] text-lg sm:ml-8 sm:text-xl">
                        開發時：每次測試，誰來付？
                    </Sticky>
                    <Hand delay={7.7} color={C.red} className="text-right text-lg sm:text-xl">
                        上線前的帳單，是開發者自己付
                    </Hand>
                </div>
            </div>
        </Card>
    );
}
