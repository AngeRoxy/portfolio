'use client';

import { useEffect, useState } from 'react';
import { setMuted, unlockAudio, play } from '@/audio/sound';
import { contact } from '@/content/contact';
import { LOCALES, type Locale } from '@/content/types';
import { canGo, PAGE_COUNT, SHEET_COUNT } from '@/magazine/pagination';
import { flipController } from '@/magazine/FlipController';
import { chapterOf } from '@/magazine/pages';
import { useMagazine } from '@/magazine/store';
import { useEdition } from '@/magazine/useEdition';
import styles from './chrome.module.css';
import { openHowTo } from './HowTo';

export const MUTED_STORAGE_KEY = 'tde:muted';
export const LOCALE_STORAGE_KEY = 'tde:locale';

const pad = (n: number) => String(n).padStart(2, '0');

function useOnCover() {
  const layout = useMagazine((s) => s.layout);
  const position = useMagazine((s) => s.position);
  if (!layout) return true;
  return layout.mode === 'spread' ? position === 0 : position === 1;
}

export async function requestFullscreen() {
  try {
    if (!document.fullscreenElement && document.fullscreenEnabled) await document.documentElement.requestFullscreen();
  } catch {
    // Refused or unsupported (iPhone): the edition simply stays in the window.
  }
}

export function switchLocale(locale: Locale) {
  const store = useMagazine.getState();
  if (store.locale === locale) return;
  store.set({ locale });
  document.documentElement.lang = locale;
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {}
  const url = new URL(window.location.href);
  url.pathname = `/${locale}`;
  window.history.replaceState(window.history.state, '', url);
  document.title = locale === 'fr' ? 'Roxanne Kouadio — The Digital Edition' : 'Roxanne Kouadio — The Digital Edition';
  flipController.prewarm(200);
}

function LanguageSwitch() {
  const { locale, dict } = useEdition();
  return (
    <div className={styles.lang} role="group" aria-label={dict.ui.language}>
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          className="chrome-btn"
          aria-pressed={l === locale}
          lang={l}
          onClick={() => {
            unlockAudio();
            play('tick');
            switchLocale(l);
          }}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function SoundToggle() {
  const muted = useMagazine((s) => s.muted);
  const { dict } = useEdition();
  return (
    <button
      type="button"
      className="chrome-btn"
      aria-pressed={!muted}
      aria-label={muted ? dict.ui.soundOn : dict.ui.soundOff}
      title={muted ? dict.ui.soundOn : dict.ui.soundOff}
      onClick={() => {
        unlockAudio();
        const next = !muted;
        setMuted(next);
        useMagazine.getState().set({ muted: next });
        try {
          localStorage.setItem(MUTED_STORAGE_KEY, next ? '1' : '0');
        } catch {}
        if (!next) play('tick');
      }}
    >
      <span className={styles.bars} data-muted={muted} aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}

function ContextMenu() {
  const { dict } = useEdition();
  const onCover = useOnCover();
  const [open, setOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);

  useEffect(() => {
    setCanFullscreen(document.fullscreenEnabled);
    const update = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', update);
    return () => document.removeEventListener('fullscreenchange', update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  return (
    <div className={styles.menu}>
      <button
        type="button"
        className="chrome-btn"
        aria-expanded={open}
        aria-controls="edition-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? dict.nav.closeMenu : dict.nav.menu}
      </button>
      {open && (
        <div id="edition-menu" className={styles.panel}>
          <button
            type="button"
            className={styles.panelItem}
            onClick={() => {
              setOpen(false);
              openHowTo();
            }}
          >
            {dict.nav.howTo}
          </button>
          {!onCover && (
            <button
              type="button"
              className={styles.panelItem}
              onClick={() => {
                setOpen(false);
                flipController.goTo(1);
              }}
            >
              {dict.nav.backToCover}
            </button>
          )}
          {canFullscreen && (
            <button
              type="button"
              className={styles.panelItem}
              onClick={() => {
                setOpen(false);
                if (document.fullscreenElement) void document.exitFullscreen();
                else void requestFullscreen();
              }}
            >
              {fullscreen ? dict.nav.exitFullscreen : dict.nav.fullscreen}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function TopBar() {
  const { dict } = useEdition();
  const phase = useMagazine((s) => s.phase);
  return (
    <header className={styles.top} data-visible={phase !== 'intro'}>
      <span className={styles.wordmark}>
        <b>RK</b> {dict.edition.name}
      </span>
      <div className={styles.cluster}>
        <ContextMenu />
        <LanguageSwitch />
        <SoundToggle />
      </div>
    </header>
  );
}

function folioLabel(mode: 'spread' | 'single', position: number) {
  if (mode === 'single') return pad(position);
  if (position === SHEET_COUNT) return pad(PAGE_COUNT);
  return `${pad(2 * position)}–${pad(2 * position + 1)}`;
}

export function BottomBar() {
  const { dict } = useEdition();
  const layout = useMagazine((s) => s.layout);
  const position = useMagazine((s) => s.position);
  const phase = useMagazine((s) => s.phase);
  const flip = useMagazine((s) => s.flip);
  const onCover = useOnCover();
  if (!layout) return null;
  const { mode } = layout;

  const label = onCover ? dict.nav.cover : `${dict.nav.page} ${folioLabel(mode, position)}`;
  const visibleChapter = mode === 'spread' ? chapterOf(Math.max(1, 2 * position)) : chapterOf(position);

  return (
    <footer className={styles.bottom} data-visible={phase !== 'intro'}>
      {onCover && !flip ? (
        <div className={styles.open}>
          <button
            type="button"
            className={styles.openBtn}
            onClick={() => {
              unlockAudio();
              void requestFullscreen();
              void flipController.flip('next');
            }}
          >
            {dict.cover.open}
            <span aria-hidden className={styles.arrow}>
              →
            </span>
          </button>
          <span className={styles.hint}>{dict.cover.hint}</span>
        </div>
      ) : (
        <nav className={styles.nav} aria-label={dict.nav.menu}>
          <button
            type="button"
            className="chrome-btn"
            aria-label={dict.nav.previous}
            disabled={!canGo(mode, position, 'prev')}
            onClick={() => void flipController.flip('prev')}
          >
            ←
          </button>
          <p className={styles.folio} aria-live="polite">
            <span>{label}</span>
            <span className={styles.total}>/ {pad(PAGE_COUNT)}</span>
            {!onCover && <span className={styles.chapter}>{dict.chapters[visibleChapter]}</span>}
          </p>
          <button
            type="button"
            className="chrome-btn"
            aria-label={dict.nav.next}
            disabled={!canGo(mode, position, 'next')}
            onClick={() => void flipController.flip('next')}
          >
            →
          </button>
        </nav>
      )}
    </footer>
  );
}

export function CvButton() {
  const { dict } = useEdition();
  const phase = useMagazine((s) => s.phase);
  return (
    <a
      className={styles.cv}
      data-visible={phase !== 'intro'}
      href={contact.cv.href}
      download={contact.cv.filename}
      onClick={() => play('tick')}
    >
      <span className={styles.cvIcon} aria-hidden>
        ↓
      </span>
      <span className={styles.cvLabel}>{dict.ui.cv}</span>
    </a>
  );
}
