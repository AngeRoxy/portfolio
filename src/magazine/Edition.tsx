'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { setMuted, unlockAudio } from '@/audio/sound';
import type { Locale } from '@/content/types';
import { IntroSequence } from '@/sequences/IntroSequence';
import { BottomBar, CvButton, LOCALE_STORAGE_KEY, MUTED_STORAGE_KEY, TopBar } from '@/ui/Chrome';
import { Cursor } from '@/ui/Cursor';
import { HowTo } from '@/ui/HowTo';
import { Book } from './Book';
import { PAGE_COUNT, pageToPosition, positionToPage, visiblePages } from './pagination';
import { flipController, PLAY_DURATION } from './FlipController';
import { computeLayout, spineX, type Layout } from './layout';
import { useMagazine } from './store';
import { useGestures } from './useGestures';

const Laptop = dynamic(() => import('@/stage/Laptop'), { ssr: false });

function laptopRect(layout: Layout) {
  const { W, H, top, mode } = layout;
  if (mode === 'spread') {
    const coverLeft = spineX(layout, -W / 2);
    return { left: coverLeft + 0.5 * W, top: top + 0.33 * H, width: 0.92 * W, height: 0.64 * H };
  }
  // Phones: tucked on the right, clear of the tagline and of the corner credits.
  return { left: layout.left + 0.5 * W, top: top + 0.5 * H, width: 0.62 * W, height: 0.34 * H };
}

/** The whole experience: studio, magazine, turning sheet, laptop, chrome and intro. */
export function Edition({ locale }: { locale: Locale }) {
  const layout = useMagazine((s) => s.layout);
  const phase = useMagazine((s) => s.phase);
  const position = useMagazine((s) => s.position);
  const turning = useMagazine((s) => s.turning);
  const bookRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [brief, setBrief] = useState<boolean | null>(null);
  const [introGone, setIntroGone] = useState(false);
  const [laptopMounted, setLaptopMounted] = useState(false);

  // Restore language, sound and reading position.
  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let muted = false;
    try {
      muted = localStorage.getItem(MUTED_STORAGE_KEY) === '1';
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {}
    setMuted(muted);
    const next = computeLayout(window.innerWidth, window.innerHeight);
    const page = Number(new URL(window.location.href).searchParams.get('p')) || 1;
    const position = pageToPosition(next.mode, page);
    const visible = visiblePages(next.mode, position);
    useMagazine.getState().set({
      locale,
      layout: next,
      position,
      reducedMotion,
      muted,
      phase: 'intro',
      reveal: Object.fromEntries(visible.map((p) => [p, 'pending'])),
    });
    setBrief(page > 1);
  }, [locale]);

  const hasLayout = layout !== null;

  useEffect(() => {
    if (!hasLayout || !canvasRef.current || !bookRef.current) return;
    flipController.attach(canvasRef.current, bookRef.current);
    return () => flipController.detach();
  }, [hasLayout]);

  useEffect(() => {
    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const s = useMagazine.getState();
        const old = s.layout;
        const next = computeLayout(window.innerWidth, window.innerHeight);
        if (old && old.vw === next.vw && old.vh === next.vh) return;
        flipController.reset();
        const patch: Partial<typeof s> = { layout: next };
        if (old && old.mode !== next.mode) {
          patch.position = pageToPosition(next.mode, positionToPage(old.mode, s.position));
        }
        s.set(patch);
        flipController.resize();
        flipController.prewarm(400);
      });
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useGestures(bookRef, hasLayout);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (useMagazine.getState().phase !== 'ready' || e.altKey || e.ctrlKey || e.metaKey) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable]')) return;
      const actions: Record<string, () => void> = {
        ArrowRight: () => void flipController.flip('next'),
        PageDown: () => void flipController.flip('next'),
        ArrowLeft: () => void flipController.flip('prev'),
        PageUp: () => void flipController.flip('prev'),
        Home: () => flipController.goTo(1),
        End: () => flipController.goTo(PAGE_COUNT),
      };
      const action = actions[e.key];
      if (!action) return;
      e.preventDefault();
      unlockAudio();
      action();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const onReveal = useCallback(() => {
    const s = useMagazine.getState();
    s.set({ phase: 'ready' });
    if (s.layout) flipController.reveal(visiblePages(s.layout.mode, s.position));
    flipController.syncUrl();
    flipController.prewarm(0);
  }, []);

  const onIntroDone = useCallback(() => setIntroGone(true), []);

  const onCover = layout ? (layout.mode === 'spread' ? position === 0 : position === 1) : false;
  const laptopWanted = phase === 'ready' && onCover && !turning;

  useEffect(() => {
    if (laptopWanted) {
      setLaptopMounted(true);
      return;
    }
    const t = window.setTimeout(() => setLaptopMounted(false), 900);
    return () => window.clearTimeout(t);
  }, [laptopWanted]);

  return (
    <main className="edition">
      <div className="studio" aria-hidden />
      {layout && <Book ref={bookRef} />}
      <canvas ref={canvasRef} className="curl-canvas" aria-hidden />
      {layout && laptopMounted && (
        <div className="laptop" data-leaving={!laptopWanted} style={laptopRect(layout)} aria-hidden>
          <Laptop />
        </div>
      )}
      <TopBar />
      <BottomBar />
      <CvButton />
      <HowTo />
      {!introGone && brief !== null && <IntroSequence brief={brief} onReveal={onReveal} onDone={onIntroDone} />}
      <Cursor />
    </main>
  );
}
