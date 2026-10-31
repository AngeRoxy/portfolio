'use client';

import { useEffect, type RefObject } from 'react';
import { unlockAudio } from '@/audio/sound';
import { flipController as c } from './FlipController';
import { useMagazine } from './store';

/**
 * Mouse: hover a corner to lift it, press and drag to turn, click to turn.
 * Touch: a horizontal swipe turns the page, a vertical one scrolls the page content.
 */
export function useGestures(bookRef: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const book = bookRef.current;
    if (!book || !enabled) return;
    let mouseDragging = false;
    let touch: { id: number; x0: number; y0: number; decided: 'flip' | 'scroll' | null } | null = null;

    const ready = () => useMagazine.getState().phase === 'ready';

    const onDown = (e: PointerEvent) => {
      unlockAudio();
      if (!ready()) return;
      if (e.pointerType === 'mouse') {
        if (e.button !== 0) return;
        if (c.grab(e.clientX, e.clientY)) {
          mouseDragging = true;
          e.preventDefault();
        }
        return;
      }
      if (!touch) touch = { id: e.pointerId, x0: e.clientX, y0: e.clientY, decided: null };
    };

    const onMove = (e: PointerEvent) => {
      if (!ready()) return;
      if (e.pointerType === 'mouse') {
        if (mouseDragging) c.drag(e.clientX, e.clientY);
        else if (e.buttons === 0) c.peek(e.clientX, e.clientY);
        return;
      }
      if (!touch || e.pointerId !== touch.id) return;
      if (touch.decided === 'flip') {
        c.drag(e.clientX, e.clientY);
        return;
      }
      if (touch.decided) return;
      const dx = e.clientX - touch.x0;
      const dy = e.clientY - touch.y0;
      if (Math.hypot(dx, dy) < 10) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.2) {
        touch.decided = c.swipe(dx < 0 ? 'next' : 'prev', touch.x0, touch.y0) ? 'flip' : 'scroll';
        if (touch.decided === 'flip') c.drag(e.clientX, e.clientY);
      } else {
        touch.decided = 'scroll';
      }
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        if (mouseDragging) {
          mouseDragging = false;
          void c.release();
        }
        return;
      }
      if (touch && e.pointerId === touch.id) {
        if (touch.decided === 'flip') void c.release();
        touch = null;
      }
    };

    // Once a swipe turns the page, keep the browser from reading it as "go back".
    const onTouchMove = (e: TouchEvent) => {
      if (touch?.decided === 'flip' && e.cancelable) e.preventDefault();
    };

    const onLeave = () => void c.cancelPeek();

    // A swipe that turned the page must not also click a link underneath.
    const onClick = (e: MouseEvent) => {
      if (c.busy) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    book.addEventListener('pointerdown', onDown);
    book.addEventListener('touchmove', onTouchMove, { passive: false });
    book.addEventListener('click', onClick, true);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      book.removeEventListener('pointerdown', onDown);
      book.removeEventListener('touchmove', onTouchMove);
      book.removeEventListener('click', onClick, true);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [bookRef, enabled]);
}
