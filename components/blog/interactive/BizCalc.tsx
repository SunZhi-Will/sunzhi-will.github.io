'use client'

import { useState } from 'react';
import { fmt, Panel, RangeField, RollNumber, Segment, sun } from './sunKit';
import s from './bizCalc.module.css';

/** 商業模式試算：把自己的數字放進去，看要幾個人付費 */
export function BizCalc() {
    const [price, setPrice] = useState(150);
    const [goal, setGoal] = useState(20000);
    const [fixed, setFixed] = useState(3000);
    const [unit, setUnit] = useState(25);
    const [rate, setRate] = useState(2);
    const [fee, setFee] = useState<'15' | '30'>('15');
    const each = (price * (100 - +fee)) / 100 - unit;
    const ok = each > 0;
    const pay = ok ? Math.ceil((goal + fixed) / each) : 0;
    return (
        <Panel title="換成你的數字，要幾個人付費？">
            <div className={s.result}>
                <div className={`${s.plate} ${sun.foil}`}>
                    <div className={s.big}>{ok ? <RollNumber value={pay} /> : '算不出來'}</div>
                    <div className={s.unit}>{ok ? '人持續付費' : '每多一個人付費，就多虧一點'}</div>
                </div>
                <dl className={s.chain}>
                    <div><dt>每月要有幾個人在用</dt><dd>{ok ? <RollNumber value={Math.ceil(pay / (rate / 100))} /> : '無'}</dd></div>
                    <div><dt>每人每月留下</dt><dd>{each < 0 ? '−' : ''}{Math.abs(each).toFixed(1)} 元</dd></div>
                </dl>
            </div>
            <div className={sun.cols}>
                <RangeField label="每人每月付" display={`${price} 元`} value={price} min={30} max={600} step={10} onChange={setPrice} />
                <RangeField label="每月想留下" display={`${fmt(goal)} 元`} value={goal} min={5000} max={100000} step={5000} onChange={setGoal} />
                <RangeField label="每月固定成本" display={`${fmt(fixed)} 元`} value={fixed} min={0} max={20000} step={500} onChange={setFixed} />
                <RangeField label="每個付費者的成本" display={`${unit} 元`} value={unit} min={0} max={150} step={5} onChange={setUnit} />
                <RangeField label="在用的人裡，付費比例" display={`${rate}%`} value={rate} min={1} max={10} onChange={setRate} />
                <div className={s.fee}><span>平台抽成</span><Segment label="平台抽成" value={fee} onChange={setFee} options={[{ value: '15', label: '15%' }, { value: '30', label: '30%' }]} /></div>
            </div>
            <div className={sun.small}>簡化試算，還沒算進免費使用者的成本（第九節會談）、行銷、退款、退訂、稅金與你自己的時間。</div>
        </Panel>
    );
}
