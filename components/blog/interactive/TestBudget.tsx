'use client'

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Icon } from './icons';
import { Note, Segmented, Stage } from './kit';
import { InteractiveFrame } from './InteractiveFrame';

const PRICE = 0.05;
// 開發期間每個項目大概會測 25 次
const RUNS = 25;

/** real：分層測試時這項打真 API 幾次；0 代表用 Mock 或固定的測試圖片 */
const TESTS = [
    { name: 'API 能不能呼叫', real: 2 },
    { name: 'Prompt 生成效果', real: 8 },
    { name: '換模型後的品質', real: 8 },
    { name: '上傳圖片處理', real: 3 },
    { name: '錯誤與超時處理', real: 0 },
    { name: '儲存、顯示、下載', real: 0 },
    { name: '按鈕與載入動畫', real: 0 },
    { name: '歷史紀錄頁面', real: 0 },
];

type Mode = 'all' | 'layered';

/** 同樣的開發工作，全部打真 API 和分層測試的帳單差多少 */
export function TestBudget() {
    const [mode, setMode] = useState<Mode>('all');
    const rows = TESTS.map((t) => ({ ...t, calls: mode === 'all' ? RUNS : t.real }));
    const calls = rows.reduce((sum, r) => sum + r.calls, 0);
    const cost = calls * PRICE;
    const max = TESTS.length * RUNS * PRICE;

    return (
        <InteractiveFrame title="測試也會花錢" kicker="測試預算" hint="假設開發期間每個項目測 25 次，每次真的生圖 US$0.05。切換看看兩種測法的差別。">
            <Segmented
                id="test-budget"
                label="測試方式"
                value={mode}
                onChange={setMode}
                options={[
                    { value: 'all', label: '每次都打真 API' },
                    { value: 'layered', label: '分層測試' },
                ]}
            />
            <Stage className="p-3 sm:p-4">
                <div className="grid gap-1.5 sm:grid-cols-2 sm:gap-x-4">
                    {rows.map((r) => {
                        const real = r.calls > 0;
                        return (
                            <div key={r.name} className="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-bold text-fg sm:text-sm">
                                <span className="truncate">{r.name}</span>
                                <motion.span
                                    key={`${r.name}-${mode}`}
                                    initial={{ opacity: 0, x: 6 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={`flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] ${real ? 'bg-danger/15 text-danger-text' : 'bg-success/15 text-success-text'}`}
                                >
                                    <Icon name={real ? 'bolt' : 'box'} className="h-3 w-3" />
                                    {real ? `真 API × ${r.calls}` : 'Mock'}
                                </motion.span>
                            </div>
                        );
                    })}
                </div>
            </Stage>
            <div>
                <div className="mb-1.5 flex items-baseline justify-between text-xs font-bold text-fg">
                    <span>開發期間的模型費用（{calls} 次真實呼叫）</span>
                    <span className="tabular-nums">US${cost.toFixed(2)}</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-fg/10">
                    <motion.div className={`h-full rounded-full ${mode === 'all' ? 'bg-danger' : 'bg-success'}`} initial={false} animate={{ width: `${(cost / max) * 100}%` }} transition={{ type: 'spring', stiffness: 110, damping: 18 }} />
                </div>
            </div>
            <Note id={mode}>
                {mode === 'all' ? (
                    <>
                        8 個項目都打真 API，一個功能開發完就花掉 US${cost.toFixed(2)}，其中一半跟模型根本無關。
                    </>
                ) : (
                    <>
                        錯誤處理、儲存下載和介面用 Mock 測，只有跟模型有關的項目打真 API，費用降到原本的 <strong>{Math.round((cost / max) * 100)}%</strong>。
                    </>
                )}
            </Note>
        </InteractiveFrame>
    );
}
