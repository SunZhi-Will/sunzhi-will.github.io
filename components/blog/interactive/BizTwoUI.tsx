'use client'

import { useState } from 'react';
import { Panel, Segment, sun } from './sunKit';
import s from './bizTwoUI.module.css';

const TEXT = {
    pretty: '截圖很漂亮，但開車時要找接單鈕，字小、按鈕也小',
    clear: '不華麗，但瞄一眼就知道去哪裡，手指一按就能接單',
};

/** 同一張派車單的兩種畫面（示意，不是任何真實產品） */
export function BizTwoUI() {
    const [ui, setUi] = useState<keyof typeof TEXT>('pretty');
    return (
        <Panel title="你正在開車，哪個畫面比較好用？">
            <Segment label="畫面" value={ui} onChange={setUi} options={[{ value: 'pretty', label: '追求視覺' }, { value: 'clear', label: '追求操作' }]} />
            <div className={s.stage}>
                {ui === 'pretty' ? (
                    <div className={`${s.phone} ${s.pretty}`} role="img" aria-label="深色漸層畫面，文字和接單按鈕都很小">
                        <div className={s.glass}><b>Good evening</b><span>今日行程與數據總覽</span></div>
                        <div className={s.row}><div className={s.glass}><b>12</b><span>趟次</span></div><div className={s.glass}><b>4.9</b><span>評分</span></div><div className={s.glass}><b>86%</b><span>接單率</span></div></div>
                        <div className={s.glass}><b>新的行程</b><span>台北車站 → 松山機場・3.2 公里・約 12 分鐘</span><i>接受</i></div>
                    </div>
                ) : (
                    <div className={`${s.phone} ${s.clear}`} role="img" aria-label="白色畫面，上車地點和接單按鈕都很大">
                        <span>上車地點</span>
                        <b>台北車站</b>
                        <span>3.2 公里，約 12 分鐘</span>
                        <i>接單</i>
                        <em>不接</em>
                    </div>
                )}
            </div>
            <div className={sun.note}>{TEXT[ui]}</div>
        </Panel>
    );
}
