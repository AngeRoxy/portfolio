import type { Mode } from './pagination';

export interface Layout {
  mode: Mode;
  vw: number;
  vh: number;
  /** Size of one page. */
  W: number;
  H: number;
  top: number;
  /** Left edge of the left page (spread) or of the page (single), before any centring shift. */
  left: number;
  compact: boolean;
}

const RATIO = 0.8;

export function computeLayout(vw: number, vh: number): Layout {
  const compact = vw < 640 || vh < 560;
  const padX = compact ? 10 : 36;
  const chromeTop = compact ? 52 : 68;
  const chromeBottom = compact ? 62 : 76;
  const availW = vw - padX * 2;
  const availH = Math.max(240, vh - chromeTop - chromeBottom);

  let H = Math.min(availH, 1100);
  let W = H * RATIO;
  if (2 * W > availW) {
    W = availW / 2;
    H = W / RATIO;
  }

  if (W >= 380 && vw >= 900) {
    W = Math.floor(W);
    H = Math.floor(H);
    return { mode: 'spread', vw, vh, W, H, top: Math.round(chromeTop + (availH - H) / 2), left: Math.round((vw - 2 * W) / 2), compact };
  }

  // One page at a time: use the screen's own proportions, within reason.
  H = Math.floor(availH);
  W = Math.floor(Math.min(availW, H * 0.86, 760));
  return { mode: 'single', vw, vh, W, H, top: chromeTop, left: Math.round((vw - W) / 2), compact };
}

/** x of the spine in viewport pixels for a given horizontal shift of the magazine. */
export function spineX(layout: Layout, offset: number) {
  return layout.mode === 'spread' ? layout.left + layout.W + offset : layout.left;
}
