'use client';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
export function useDrinkSelect(ids: string[], value: string, onChange: (id: string) => void) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const selected = Math.max(0, ids.indexOf(value));
  function show() {
    setActive(selected);
    setOpen(true);
  }
  function choose(index: number) {
    onChange(ids[index]);
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  useEffect(() => {
    if (open)
      list.current?.children[active]?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [open, active]);
  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) show();
      else
        setActive(
          (index) => (index + (event.key === 'ArrowDown' ? 1 : -1) + ids.length) % ids.length,
        );
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (open) choose(active);
      else show();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Tab') setOpen(false);
    else if (open && (event.key === 'Home' || event.key === 'End')) {
      event.preventDefault();
      setActive(event.key === 'Home' ? 0 : ids.length - 1);
    }
  }
  return { open, active, root, trigger, list, show, choose, setOpen, onKeyDown };
}
