'use client'

import { useEffect, useId, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { motion, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import s from './sunKit.module.css';

/**
 * SunUI「質感」語言的文章元件零件（規範：sunui-design/apps/web/DESIGN.md）。
 * 只放自己重寫的簡化版，這個 repo 是公開的，不要把 SunUI Pro 的原始碼放進來。
 */
export const sun = s;
export const springs = {
    snappy: { type: 'spring', stiffness: 520, damping: 34 },
    gentle: { type: 'spring', stiffness: 240, damping: 30 },
} as const;
export const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

/** 一個元件一塊表面，標題就是它要回答的問題 */
export function Panel({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className={`not-prose my-10 ${s.panel}`} aria-label={title}>
            <div className={s.inner}><div className={s.title}>{title}</div>{children}</div>
        </section>
    );
}

export function Segment<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; label: ReactNode }[]; onChange: (v: T) => void }) {
    const id = useId();
    const reduce = useReducedMotion();
    const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const next = (options.findIndex((o) => o.value === value) + step + options.length) % options.length;
        onChange(options[next].value);
        e.currentTarget.querySelectorAll('button')[next]?.focus();
    };
    return (
        <div className={s.segment} role="radiogroup" aria-label={label} onKeyDown={onKey}>
            {options.map((o) => (
                <button key={o.value} type="button" role="radio" aria-checked={o.value === value} tabIndex={o.value === value ? 0 : -1} className={s.segBtn} onClick={() => onChange(o.value)}>
                    {o.value === value && <motion.span layoutId={id} className={s.segThumb} transition={reduce ? { duration: 0 } : springs.snappy} aria-hidden="true" />}
                    <span>{o.label}</span>
                </button>
            ))}
        </div>
    );
}

export function RangeField({ label, display, value, min, max, step = 1, onChange }: { label: string; display: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void }) {
    return (
        <label style={{ display: 'block' }}>
            <span className={s.rangeHead}><span>{label}</span><span className={s.num}>{display}</span></span>
            <input type="range" className={s.range} style={{ '--p': `${((value - min) / (max - min)) * 100}%` } as CSSProperties} min={min} max={max} step={step} value={value} aria-valuetext={display} onChange={(e) => onChange(+e.target.value)} />
        </label>
    );
}

/** 數字用彈簧滾到新值；減少動態時直接換 */
export function RollNumber({ value }: { value: number }) {
    const reduce = useReducedMotion();
    const spring = useSpring(value, { stiffness: 240, damping: 30 });
    const text = useTransform(spring, fmt);
    useEffect(() => { if (reduce) spring.jump(value); else spring.set(value); }, [value, reduce, spring]);
    return <motion.span className={s.num}>{text}</motion.span>;
}
