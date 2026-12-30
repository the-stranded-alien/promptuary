import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown } from '../icons';
import { usePanel } from './usePanel';

export interface Option { value: string; label: string; /** A heading above the options that share it. */ group?: string }

/** Promptuary's dropdown. Never use the browser's <select>: its arrow and its list can't follow our themes. */
export default function Select({ label, value, options, onChange, hideLabel }: { label: string; value: string; options: Option[]; onChange: (value: string) => void; hideLabel?: boolean }) {
  const { open, setOpen, root, button, panel } = usePanel();
  const id = useId(), [active, setActive] = useState(0), typed = useRef({ text: '', at: 0 });
  const chosen = Math.max(0, options.findIndex((o) => o.value === value));
  const show = (i = chosen) => { setActive(i); setOpen(true); };
  const pick = (i: number) => { setOpen(false); if (options[i] && options[i].value !== value) onChange(options[i].value); };

  // The one you are on stays in view, without moving the page
  useEffect(() => {
    const list = panel.current, el = list?.querySelector<HTMLElement>('.is-active'); if (!open || !list || !el) return;
    if (el.offsetTop < list.scrollTop + 30) list.scrollTo(0, el.offsetTop - 34);
    else if (el.offsetTop + el.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTo(0, el.offsetTop + el.offsetHeight - list.clientHeight + 6);
  }, [open, active, panel]);

  const onKeyDown = (e: KeyboardEvent) => {
    const last = options.length - 1, { key } = e;
    if (e.metaKey || e.ctrlKey) return;
    const to = { ArrowDown: Math.min(last, active + 1), ArrowUp: Math.max(0, active - 1), Home: 0, End: last, PageDown: Math.min(last, active + 8), PageUp: Math.max(0, active - 8) }[key];
    if (to !== undefined) { e.preventDefault(); if (open) setActive(to); else show(key === 'Home' || key === 'End' ? to : chosen); }
    else if (key === 'Enter' || (key === ' ' && Date.now() - typed.current.at > 600)) { e.preventDefault(); if (open) pick(active); else show(); }
    else if (key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); setOpen(false); }
    else if (key === 'Tab' && open) pick(active);
    else if (key.length === 1) {
      e.preventDefault(); e.stopPropagation(); // typing goes to an option, not to the app's shortcuts
      const again = Date.now() - typed.current.at < 600, text = (again ? typed.current.text : '') + key.toLowerCase();
      typed.current = { text, at: Date.now() };
      const from = open ? active : chosen, order = options.map((_, i) => (from + i + (text.length > 1 ? 0 : 1)) % options.length);
      const hit = order.find((i) => options[i].label.toLowerCase().startsWith(text));
      if (hit !== undefined) show(hit); else if (!open) show();
    }
  };

  const groups = options.reduce<{ name?: string; items: { o: Option; i: number }[] }[]>((all, o, i) => { if (!all.length || all.at(-1)!.name !== o.group) all.push({ name: o.group, items: [] }); all.at(-1)!.items.push({ o, i }); return all; }, []);
  const item = ({ o, i }: { o: Option; i: number }) => (
    <div key={o.value} id={`${id}-${i}`} role="option" aria-selected={i === chosen} className={`picker-option ${i === active ? 'is-active' : ''}`} onPointerMove={() => { if (i !== active) setActive(i); }} onClick={() => pick(i)}>
      <span>{o.label}</span>{i === chosen && <Check size={14} />}
    </div>
  );
  return (
    <div className="picker" ref={root}>
      <span id={`${id}-label`} className={hideLabel ? 'sr-only' : 'picker-label'}>{label}</span>
      <div className="picker-anchor">
        <button ref={button} type="button" role="combobox" className="picker-button" aria-labelledby={`${id}-label`} aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? `${id}-list` : undefined} aria-activedescendant={open ? `${id}-${active}` : undefined}
          onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKeyDown}>
          <span>{options[chosen]?.label}</span><ChevronDown size={14} className="picker-arrow" />
        </button>
        {open && (
          <div ref={panel} id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} className="picker-panel picker-list" onPointerDown={(e) => e.preventDefault()}>
            {groups.map((g, n) => (g.name ? <div key={g.name} role="group" aria-labelledby={`${id}-g${n}`}><div id={`${id}-g${n}`} role="presentation" className="picker-group">{g.name}</div>{g.items.map(item)}</div> : g.items.map(item)))}
          </div>
        )}
      </div>
    </div>
  );
}
