import { domToCanvas } from 'modern-screenshot';

/**
 * Turns a DOM page into a canvas the curl renderer can use as a texture.
 * Snapshots are cached per page, language and size, and taken while the browser is idle.
 */

const MAX_ENTRIES = 10;
const cache = new Map<string, HTMLCanvasElement>();
const pending = new Map<string, Promise<HTMLCanvasElement>>();
let onEvict: ((canvas: HTMLCanvasElement) => void) | null = null;

export function setEvictionHandler(handler: (canvas: HTMLCanvasElement) => void) {
  onEvict = handler;
}

export function snapshotKey(page: number | string, locale: string, W: number, H: number) {
  return `${page}:${locale}:${Math.round(W)}x${Math.round(H)}`;
}

export function getSnapshot(key: string) {
  const canvas = cache.get(key);
  if (canvas) {
    cache.delete(key);
    cache.set(key, canvas);
  }
  return canvas;
}

function store(key: string, canvas: HTMLCanvasElement) {
  cache.set(key, canvas);
  while (cache.size > MAX_ENTRIES) {
    const [oldKey, oldCanvas] = cache.entries().next().value as [string, HTMLCanvasElement];
    cache.delete(oldKey);
    onEvict?.(oldCanvas);
  }
}

export function clearSnapshots() {
  for (const canvas of cache.values()) onEvict?.(canvas);
  cache.clear();
}

async function settle(el: HTMLElement) {
  await document.fonts.ready;
  await Promise.all(
    Array.from(el.querySelectorAll('img')).map((img) => (img.complete ? null : img.decode().catch(() => null))),
  );
}

export function snapshot(el: HTMLElement, key: string, W: number, H: number): Promise<HTMLCanvasElement> {
  const cached = getSnapshot(key);
  if (cached) return Promise.resolve(cached);
  const inflight = pending.get(key);
  if (inflight) return inflight;

  const scale = Math.min(window.devicePixelRatio || 1, 2);
  const job = settle(el)
    .then(() =>
      domToCanvas(el, {
        width: W,
        height: H,
        scale,
        // Hidden pages are only transparent, so their children keep their real styles.
        style: { opacity: '1', left: '0', top: '0', transform: 'none' },
        filter: (node) => !(node instanceof HTMLElement && node.dataset.snapshotExclude !== undefined),
      }),
    )
    .then((canvas) => {
      store(key, canvas);
      return canvas;
    })
    .finally(() => pending.delete(key));

  pending.set(key, job);
  return job;
}

/** The back of a sheet in single-page mode: blank paper with the front faintly showing through. */
export function paperBack(front: HTMLCanvasElement, key: string) {
  const cached = getSnapshot(key);
  if (cached) return cached;
  const canvas = document.createElement('canvas');
  canvas.width = front.width;
  canvas.height = front.height;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ece8e1';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.globalAlpha = 0.07;
  ctx.translate(canvas.width, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(front, 0, 0);
  store(key, canvas);
  return canvas;
}

export function whenIdle(task: () => void) {
  if ('requestIdleCallback' in window) window.requestIdleCallback(task, { timeout: 800 });
  else setTimeout(task, 120);
}
