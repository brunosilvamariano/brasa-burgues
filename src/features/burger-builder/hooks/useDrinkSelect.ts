'use client';
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
export function useDrinkSelect(ids: string[], value: string, onChange: (id: string) => void) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [placement, setPlacement] = useState({ side: 'bottom', height: 280 });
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
  useLayoutEffect(() => {
    if (!open) return;
    function position() {
      const rect = trigger.current?.getBoundingClientRect();
      if (!rect) return;
      const view = window.visualViewport;
      const top =
        (view?.offsetTop ?? 0) +
        (document.querySelector('header')?.getBoundingClientRect().height ?? 0) +
        12;
      const bottom =
        (view?.offsetTop ?? 0) +
        (view?.height ?? window.innerHeight) -
        (window.innerWidth <= 760 ? 88 : 16);
      const below = bottom - rect.bottom - 6;
      const above = rect.top - top - 6;
      const side = below >= 200 || below >= above ? 'bottom' : 'top';
      const height = Math.max(54, Math.min(280, Math.floor(side === 'bottom' ? below : above)));
      setPlacement((previous) =>
        previous.side === side && previous.height === height ? previous : { side, height },
      );
    }
    position();
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    window.visualViewport?.addEventListener('resize', position);
    return () => {
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', position, true);
      window.visualViewport?.removeEventListener('resize', position);
    };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  useEffect(() => {
    const menu = list.current,
      option = menu?.children[active] as HTMLElement | undefined;
    if (open && menu && option) {
      if (option.offsetTop < menu.scrollTop) menu.scrollTop = option.offsetTop;
      else if (option.offsetTop + option.offsetHeight > menu.scrollTop + menu.clientHeight)
        menu.scrollTop = option.offsetTop + option.offsetHeight - menu.clientHeight;
    }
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
  return { placement, open, active, root, trigger, list, show, choose, setOpen, onKeyDown };
}
