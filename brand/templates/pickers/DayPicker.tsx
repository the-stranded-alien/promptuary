import { useEffect, useState, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight, Calendar } from '../icons';
import Select from './Select';
import { usePanel } from './usePanel';

const at = (day: string) => new Date(`${day}T12:00:00Z`), iso = (d: Date) => d.toISOString().slice(0, 10);
const add = (day: string, n: number) => iso(new Date(at(day).getTime() + n * 864e5));
const say = (day: string, o: Intl.DateTimeFormatOptions) => at(day).toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' });
const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
/** The same day another month, or that month's last day. */
const addMonth = (day: string, n: number) => {
  const d = at(day), first = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1, 12)), days = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  first.setUTCDate(Math.min(d.getUTCDate(), days)); return iso(first);
};

/** Promptuary's date picker. Days are YYYY-MM-DD. Never use the browser's date field: it looks different everywhere. */
export default function DayPicker({ label, value, min, max, onChange }: { label: string; value: string; min: string; max: string; onChange: (day: string) => void }) {
  const { open, setOpen, close, root, button, panel } = usePanel();
  const [on, setOn] = useState(value), [moved, setMoved] = useState(0);
  const clamp = (d: string) => (d < min ? min : d > max ? max : d);
  const go = (d: string, focus = true) => { setOn(clamp(d)); if (focus) setMoved((n) => n + 1); };
  const month = on.slice(0, 7), first = `${month}-01`, start = add(first, -((at(first).getUTCDay() + 6) % 7));
  const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => add(start, w * 7 + d))).filter((w) => w.some((d) => d.startsWith(month)));
  const months: { value: string; label: string; group: string }[] = [];
  for (let m = max.slice(0, 7); m >= min.slice(0, 7); m = addMonth(`${m}-01`, -1).slice(0, 7)) months.push({ value: m, label: say(`${m}-01`, { month: 'long', year: 'numeric' }), group: m.slice(0, 4) });

  useEffect(() => { if (open) panel.current?.querySelector<HTMLElement>('[tabindex="0"][data-day]')?.focus(); }, [open, moved, panel]);

  const onGrid = (e: KeyboardEvent) => {
    const day = (at(on).getUTCDay() + 6) % 7;
    const to = { ArrowLeft: () => add(on, -1), ArrowRight: () => add(on, 1), ArrowUp: () => add(on, -7), ArrowDown: () => add(on, 7), Home: () => add(on, -day), End: () => add(on, 6 - day), PageUp: () => addMonth(on, -1), PageDown: () => addMonth(on, 1) }[e.key];
    if (to) { e.preventDefault(); go(to()); }
  };
  return (
    <div className="picker" ref={root}>
      <div className="picker-anchor">
        <button ref={button} type="button" className="picker-button" aria-haspopup="dialog" aria-expanded={open} onClick={() => { if (open) setOpen(false); else { setOn(value); setOpen(true); } }}>
          <Calendar size={16} /><span><span className="sr-only">{label}, </span>{say(value, { day: 'numeric', month: 'short', year: 'numeric' })}</span>
        </button>
        {open && (
          <div ref={panel} role="dialog" aria-label={label} className="picker-panel picker-days" onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } }}>
            <div className="picker-head">
              <button type="button" className="icon-btn" aria-label="The month before" disabled={month <= min.slice(0, 7)} onClick={() => go(addMonth(on, -1), false)}><ArrowLeft size={16} /></button>
              <Select hideLabel label="Month" value={month} options={months} onChange={(m) => go(`${m}-${on.slice(8)}` > iso(new Date(Date.UTC(+m.slice(0, 4), +m.slice(5), 0, 12))) ? iso(new Date(Date.UTC(+m.slice(0, 4), +m.slice(5), 0, 12))) : `${m}-${on.slice(8)}`, false)} />
              <button type="button" className="icon-btn" aria-label="The month after" disabled={month >= max.slice(0, 7)} onClick={() => go(addMonth(on, 1), false)}><ArrowRight size={16} /></button>
            </div>
            <table onKeyDown={onGrid}>
              <thead><tr>{WEEK.map((d) => <th key={d} scope="col"><span aria-hidden="true">{d.slice(0, 2)}</span><span className="sr-only">{d}</span></th>)}</tr></thead>
              <tbody>{weeks.map((w) => <tr key={w[0]}>{w.map((d) => (
                <td key={d}>{d.startsWith(month) && <button type="button" data-day={d} tabIndex={d === on ? 0 : -1} disabled={d < min || d > max} aria-current={d === value ? 'date' : undefined} aria-label={say(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} onClick={() => { close(); if (d !== value) onChange(d); }}>{+d.slice(8)}</button>}</td>
              ))}</tr>)}</tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
