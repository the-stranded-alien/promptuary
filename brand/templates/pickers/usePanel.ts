import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/** What every panel that hangs from a button does: opens where there is room, stays on screen, and closes on a click elsewhere or Escape. */
export function usePanel() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null), button = useRef<HTMLButtonElement>(null), panel = useRef<HTMLDivElement>(null);
  const close = (refocus = true) => { setOpen(false); if (refocus) button.current?.focus(); };

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const el = panel.current, at = button.current?.getBoundingClientRect(); if (!el || !at) return;
      el.style.left = '0px'; el.style.maxHeight = '';
      const below = innerHeight - at.bottom - 14, above = at.top - 14, up = below < Math.min(el.scrollHeight, 260) && above > below;
      el.style.maxHeight = `${Math.min(360, Math.max(140, up ? above : below))}px`;
      el.style.top = up ? 'auto' : 'calc(100% + 6px)'; el.style.bottom = up ? 'calc(100% + 6px)' : 'auto';
      const box = el.getBoundingClientRect(), right = document.documentElement.clientWidth - 10;
      el.style.left = `${Math.max(10 - box.left, Math.min(0, right - box.right))}px`;
    };
    place();
    addEventListener('resize', place);
    return () => removeEventListener('resize', place);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', away); document.addEventListener('focusin', away);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('focusin', away); };
  }, [open]);

  return { open, setOpen, close, root, button, panel };
}
