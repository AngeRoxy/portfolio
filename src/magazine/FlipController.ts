import { play } from '@/audio/sound';
import {
  bookOffset,
  canGo,
  describeFlip,
  isStiff,
  pageToPosition,
  positionToPage,
  step,
  visiblePages,
  type Direction,
  type Flip,
} from './pagination';
import type { CurlRenderer } from './curl/CurlRenderer';
import { computeCurl, turnedPosition, type Curl, type Vec2 } from './curl/geometry';
import { spineX, type Layout } from './layout';
import { getSnapshot, paperBack, setEvictionHandler, snapshot, snapshotKey, whenIdle } from './snapshot/snapshot';
import { useMagazine } from './store';

type SessionKind = 'peek' | 'drag' | 'auto';

interface Session {
  flip: Flip;
  grab: Vec2;
  /** Position of the grabbed point when the sheet lies flat on the right / on the left. */
  flatRight: Vec2;
  flatLeft: Vec2;
  P: Vec2;
  kind: SessionKind;
  /** How the pointer drives P: absolute (mouse on a corner) or relative (touch swipe). */
  pointer0: Vec2 | null;
  P0: Vec2;
  gain: number;
  samples: { x: number; t: number }[];
  ready: boolean;
  released: boolean;
  moved: boolean;
  /** Pages uncovered by this turn, and whether they have started printing. */
  fresh: number[];
  revealed: boolean;
  raf: number;
  curl: Curl | null;
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

/** Longest entrance animation of a page, delays included. */
export const PLAY_DURATION = 2000;

/**
 * Turns pages. The DOM magazine stays the source of truth at rest; while a sheet moves,
 * it is hidden and replaced by its WebGL double, drawn from snapshots of its two faces.
 */
export class FlipController {
  private renderer: CurlRenderer | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private book: HTMLElement | null = null;
  private pages = new Map<number, HTMLElement>();
  private session: Session | null = null;
  private queue: { dir: Direction; duration: number }[] = [];
  private playTimers = new Map<number, number>();
  private prewarmTimer = 0;
  private webgl = true;
  private attachment = 0;

  private get s() {
    return useMagazine.getState();
  }

  attach(canvas: HTMLCanvasElement, book: HTMLElement) {
    this.canvas = canvas;
    this.book = book;
    this.resize();
    // three.js arrives after first paint, while the RK intro plays.
    const attachment = ++this.attachment;
    import('./curl/CurlRenderer')
      .then(({ CurlRenderer }) => {
        if (attachment !== this.attachment) return;
        this.renderer = new CurlRenderer(canvas);
        setEvictionHandler((c) => this.renderer?.release(c));
        this.resize();
      })
      .catch(() => {
        // No WebGL: pages still change, with a simple cross-fade.
        this.webgl = false;
      });
  }

  detach() {
    this.attachment++;
    cancelAnimationFrame(this.session?.raf ?? 0);
    this.session = null;
    this.renderer?.dispose();
    this.renderer = null;
  }

  registerPage(n: number, el: HTMLElement | null) {
    if (el) this.pages.set(n, el);
    else this.pages.delete(n);
  }

  get busy() {
    return this.session !== null && this.session.kind !== 'peek';
  }

  get canAnimate() {
    return this.webgl && this.renderer !== null && !this.s.reducedMotion;
  }

  resize() {
    const layout = this.s.layout;
    if (!layout) return;
    this.renderer?.resize(layout.vw, layout.vh, window.devicePixelRatio || 1);
    this.applyOffset(bookOffset(layout.mode, this.s.position, layout.W));
  }

  private applyOffset(offset: number) {
    if (this.book) this.book.style.transform = `translate3d(${offset}px, 0, 0)`;
  }

  // ---------------------------------------------------------------- textures

  private key(page: number | string) {
    const { layout, locale } = this.s;
    return snapshotKey(page, locale, layout!.W, layout!.H);
  }

  private async capture(page: number) {
    const el = this.pages.get(page);
    const { layout, reveal } = this.s;
    if (!el || !layout) throw new Error(`page ${page} not mounted`);
    const cached = getSnapshot(this.key(page));
    if (cached) return cached;
    if (reveal[page] && reveal[page] !== 'done') {
      // Photograph the finished page, never an entrance animation halfway through.
      this.s.setReveal([page], 'done');
      await nextFrame();
    }
    return snapshot(el, this.key(page), layout.W, layout.H);
  }

  private async faces(flip: Flip): Promise<[HTMLCanvasElement, HTMLCanvasElement]> {
    const front = await this.capture(flip.front);
    const back = flip.back ? await this.capture(flip.back) : paperBack(front, this.key(`paper-${flip.front}`));
    return [front, back];
  }

  /**
   * Photograph the sheets on either side while the browser has nothing better to do.
   * Hidden pages go first; a page still playing its entrance waits until it is printed.
   */
  prewarm(delay = 0) {
    window.clearTimeout(this.prewarmTimer);
    this.prewarmTimer = window.setTimeout(() => {
      const { layout, position, reveal } = this.s;
      if (!layout || !this.canAnimate) return;
      let later = false;
      for (const dir of ['next', 'prev'] as Direction[]) {
        if (!canGo(layout.mode, position, dir)) continue;
        const flip = describeFlip(layout.mode, position, dir);
        for (const page of [flip.front, flip.back]) {
          if (page === null) continue;
          if (reveal[page] && reveal[page] !== 'done') {
            later = true;
            continue;
          }
          whenIdle(() => {
            if (!this.session || this.session.kind === 'peek') this.capture(page).catch(() => {});
          });
        }
      }
      if (later) this.prewarm(400);
    }, delay);
  }

  // ---------------------------------------------------------------- sessions

  private start(dir: Direction, grabY: number, kind: SessionKind): Session | null {
    const { layout, position, flip } = this.s;
    if (!layout || this.session || flip || !canGo(layout.mode, position, dir)) return null;
    const desc = describeFlip(layout.mode, position, dir);
    const grab = { x: layout.W, y: Math.min(layout.H, Math.max(0, grabY)) };
    const flatRight = grab;
    const flatLeft = turnedPosition(grab);
    const P = dir === 'next' ? flatRight : flatLeft;
    const session: Session = {
      flip: desc,
      grab,
      flatRight,
      flatLeft,
      P,
      P0: P,
      kind,
      pointer0: null,
      gain: layout.mode === 'single' ? 2 : 1,
      samples: [],
      ready: false,
      released: false,
      moved: false,
      fresh: [],
      revealed: false,
      raf: 0,
      curl: null,
    };
    this.session = session;

    this.faces(desc)
      .then(([front, back]) => {
        if (this.session !== session) return;
        this.renderer!.setFaces(front, back);
        session.ready = true;
        this.draw(session);
        this.canvas!.style.visibility = 'visible';
        // Swap the DOM in the same frame as the first WebGL drawing.
        const visibleNow = visiblePages(layout.mode, position);
        const fresh = desc.under.filter((p) => !visibleNow.includes(p));
        session.fresh = fresh;
        this.s.setReveal(fresh, 'pending');
        this.s.set({ flip: desc });
        if (session.released) this.release();
      })
      .catch(() => {
        if (this.session === session) this.session = null;
      });
    return session;
  }

  private draw(session: Session) {
    const layout = this.s.layout!;
    const { W, H, mode } = layout;
    const stiff = isStiff(mode, session.flip.front);
    const curl = computeCurl(session.P, session.grab, W, H, (stiff ? 0.48 : 0.17) * W);
    session.curl = curl;
    let offset = 0;
    if (mode === 'spread') {
      const from = session.flip.fromSheets;
      offset = lerp(bookOffset(mode, from, W), bookOffset(mode, from + 1, W), easeInOut(curl.progress));
      this.applyOffset(offset);
    }
    this.renderer!.draw({
      spineX: spineX(layout, offset),
      top: layout.top,
      W,
      H,
      shadowFrom: mode === 'spread' ? -W : 0,
      vanish: mode === 'single',
      curl,
    });
    // The uncovered page starts printing while the turned sheet is still settling.
    const landing = session.flip.dir === 'next' ? curl.progress > 0.82 : curl.progress < 0.18;
    if (landing && !session.revealed && session.kind !== 'peek') {
      session.revealed = true;
      this.reveal(session.fresh);
    }
  }

  private schedule(session: Session) {
    if (session.raf || !session.ready) return;
    session.raf = requestAnimationFrame(() => {
      session.raf = 0;
      if (this.session === session) this.draw(session);
    });
  }

  private tween(session: Session, to: Vec2, duration: number, lift: number, ease: (t: number) => number) {
    return new Promise<void>((resolve) => {
      const from = { ...session.P };
      const t0 = performance.now();
      const tick = (now: number) => {
        if (this.session !== session) return resolve();
        const t = Math.min(1, (now - t0) / duration);
        const e = ease(t);
        session.P = { x: lerp(from.x, to.x, e), y: lerp(from.y, to.y, e) - Math.sin(Math.PI * e) * lift };
        if (session.ready) this.draw(session);
        if (t < 1) requestAnimationFrame(tick);
        else resolve();
      };
      requestAnimationFrame(tick);
    });
  }

  private async waitReady(session: Session) {
    while (!session.ready && this.session === session) await new Promise((r) => setTimeout(r, 16));
    return this.session === session;
  }

  private finish(session: Session, complete: boolean) {
    if (this.session !== session) return;
    const { layout, position } = this.s;
    if (!layout) return;
    const { mode, W } = layout;
    const flip = session.flip;
    const newPosition = complete ? step(mode, position, flip.dir) : position;

    const before = visiblePages(mode, position);
    const after = visiblePages(mode, newPosition);
    const fresh = flip.under.filter((p) => !before.includes(p));

    this.s.set({ position: newPosition, flip: null });
    if (complete) {
      this.s.setReveal(after.filter((p) => !fresh.includes(p) && !before.includes(p)), 'done');
      this.reveal(fresh.filter((p) => after.includes(p)));
    } else {
      this.s.setReveal(fresh, 'done');
    }
    this.applyOffset(bookOffset(mode, newPosition, W));
    this.renderer?.clear();
    if (this.canvas) this.canvas.style.visibility = 'hidden';
    this.session = null;
    this.s.set({ cursor: 'default', turning: this.queue.length > 0 });
    if (complete) this.syncUrl();

    const queued = this.queue.shift();
    if (queued) void this.flip(queued.dir, queued.duration);
    else this.prewarm(complete ? PLAY_DURATION + 100 : 0);
  }

  /** Let freshly revealed pages play their entrance, then mark them as printed. */
  reveal(pages: number[]) {
    const fresh = pages.filter((p) => this.s.reveal[p] !== 'play');
    if (!fresh.length) return;
    this.s.setReveal(fresh, 'play');
    for (const p of fresh) {
      window.clearTimeout(this.playTimers.get(p));
      this.playTimers.set(
        p,
        window.setTimeout(() => this.s.setReveal([p], 'done'), PLAY_DURATION),
      );
    }
  }

  syncUrl() {
    const { layout, position } = this.s;
    if (!layout) return;
    const page = positionToPage(layout.mode, position);
    const url = new URL(window.location.href);
    if (page <= 1) url.searchParams.delete('p');
    else url.searchParams.set('p', String(page));
    window.history.replaceState(window.history.state, '', url);
  }

  // ---------------------------------------------------------------- public API

  async flip(dir: Direction, duration?: number): Promise<boolean> {
    const { layout, position } = this.s;
    if (!layout || !canGo(layout.mode, position, dir)) return false;

    if (!this.canAnimate) {
      this.jump(step(layout.mode, position, dir));
      return true;
    }

    let session = this.session;
    if (session && session.kind === 'peek' && session.flip.dir === dir) {
      session.kind = 'auto';
    } else if (session) {
      if (!this.queue.length) this.queue.push({ dir, duration: duration ?? 500 });
      return false;
    } else {
      session = this.start(dir, layout.H, 'auto');
      if (!session) return false;
    }

    this.s.set({ turning: true });
    const stiff = isStiff(layout.mode, session.flip.front);
    const ms = duration ?? (stiff ? 1350 : 900);
    play(stiff ? 'cover' : 'flip', ms < 600 ? 0.6 : 1);
    if (!(await this.waitReady(session))) return false;
    const target = dir === 'next' ? session.flatLeft : session.flatRight;
    await this.tween(session, target, ms, (stiff ? 0.08 : 0.2) * layout.H, easeInOut);
    this.finish(session, true);
    return true;
  }

  /** Several sheets at once, as a quick riffle (or a cut when motion is reduced). */
  goTo(page: number) {
    const { layout, position } = this.s;
    if (!layout || this.busy) return;
    const target = pageToPosition(layout.mode, page);
    const diff = target - position;
    if (!diff) return;
    if (!this.canAnimate || Math.abs(diff) > 8) {
      this.jump(target);
      return;
    }
    const dir: Direction = diff > 0 ? 'next' : 'prev';
    this.queue = Array.from({ length: Math.abs(diff) - 1 }, () => ({ dir, duration: 420 }));
    void this.flip(dir, 420);
  }

  /** Drop any sheet in motion, e.g. when the window is resized mid-turn. */
  reset() {
    if (this.session) cancelAnimationFrame(this.session.raf);
    this.session = null;
    this.queue = [];
    this.renderer?.clear();
    if (this.canvas) this.canvas.style.visibility = 'hidden';
    this.s.set({ flip: null, turning: false, cursor: 'default' });
  }

  jump(position: number) {
    const layout = this.s.layout;
    if (!layout) return;
    this.session = null;
    this.queue = [];
    this.s.set({ turning: false });
    this.book?.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
    this.s.set({ position, flip: null });
    this.applyOffset(bookOffset(layout.mode, position, layout.W));
    this.reveal(visiblePages(layout.mode, position));
    this.syncUrl();
    this.prewarm(PLAY_DURATION + 100);
  }

  // ---------------------------------------------------------------- pointer input

  /** Which corner or edge of the magazine is under the pointer, if any. */
  hit(x: number, y: number): { dir: Direction; grabY: number; corner: boolean } | null {
    const { layout, position } = this.s;
    // A lifted corner (peek) is a flip in progress, so the store's `flip` is not checked here.
    if (!layout || this.busy) return null;
    const { W, H, mode } = layout;
    const ly = y - layout.top;
    if (ly < 0 || ly > H) return null;
    const cornerZone = Math.min(140, Math.max(56, W * 0.16));
    const edgeZone = Math.min(90, Math.max(36, W * 0.1));
    const spine = spineX(layout, bookOffset(mode, position, W));
    const lx = x - spine;
    const nearTop = ly < cornerZone;
    const nearBottom = ly > H - cornerZone;
    const corner = nearTop || nearBottom;
    const grabY = nearTop ? 0 : nearBottom ? H : ly;

    if (canGo(mode, position, 'next') && lx <= W && lx > W - (corner ? cornerZone : edgeZone)) {
      return { dir: 'next', grabY, corner };
    }
    const leftEdge = mode === 'spread' ? -W : 0;
    if (canGo(mode, position, 'prev') && lx >= leftEdge && lx < leftEdge + (corner ? cornerZone : edgeZone)) {
      return { dir: 'prev', grabY, corner };
    }
    return null;
  }

  private sheetPoint(x: number, y: number): Vec2 {
    const layout = this.s.layout!;
    const spine = spineX(layout, bookOffset(layout.mode, this.s.position, layout.W));
    const px = x - spine;
    const py = y - layout.top;
    // In single-page mode the turned sheet lies off screen, mirrored: double the travel.
    return layout.mode === 'single' ? { x: 2 * px - layout.W, y: py } : { x: px, y: py };
  }

  /** Mouse hovering a corner: the page lifts a little and follows the cursor. */
  peek(x: number, y: number) {
    if (!this.canAnimate || this.busy) return;
    const target = this.hit(x, y);
    const session = this.session;
    if (session?.kind === 'peek') {
      if (!target || target.dir !== session.flip.dir || !target.corner) {
        void this.cancelPeek();
        return;
      }
      session.P = this.sheetPoint(x, y);
      this.schedule(session);
      return;
    }
    if (target?.corner && !session) {
      const s = this.start(target.dir, target.grabY, 'peek');
      if (s) {
        s.P = this.sheetPoint(x, y);
        this.s.set({ cursor: target.dir === 'next' ? 'corner-next' : 'corner-prev' });
      }
    }
  }

  async cancelPeek() {
    const session = this.session;
    if (!session || session.kind !== 'peek') return;
    session.kind = 'auto';
    this.s.set({ cursor: 'default' });
    if (await this.waitReady(session)) {
      await this.tween(session, session.flip.dir === 'next' ? session.flatRight : session.flatLeft, 220, 0, easeOut);
    }
    this.finish(session, false);
  }

  /** Mouse pressed on a corner or an edge. Returns true when the gesture is taken. */
  grab(x: number, y: number) {
    if (this.busy || !this.canAnimate) return false;
    const target = this.hit(x, y);
    let session = this.session;
    if (session?.kind === 'peek' && target && session.flip.dir === target.dir) {
      session.kind = 'drag';
    } else {
      if (!target || session) return false;
      session = this.start(target.dir, target.grabY, 'drag');
      if (!session) return false;
      session.P = this.sheetPoint(x, y);
    }
    session.samples = [{ x, t: performance.now() }];
    this.s.set({ cursor: 'grab', turning: true });
    return true;
  }

  /** Touch swipe that has been recognised as horizontal. */
  swipe(dir: Direction, x0: number, y0: number) {
    if (!this.canAnimate) {
      void this.flip(dir);
      return false;
    }
    if (this.busy || this.session) return false;
    const layout = this.s.layout!;
    const session = this.start(dir, y0 - layout.top, 'drag');
    if (!session) return false;
    session.pointer0 = { x: x0, y: y0 };
    session.gain = layout.mode === 'single' ? 2 : 1.3;
    session.samples = [{ x: x0, t: performance.now() }];
    this.s.set({ turning: true });
    return true;
  }

  drag(x: number, y: number) {
    const session = this.session;
    if (!session || session.kind !== 'drag') return;
    if (session.pointer0) {
      session.P = {
        x: session.P0.x + (x - session.pointer0.x) * session.gain,
        y: session.P0.y + (y - session.pointer0.y) * 0.5,
      };
    } else {
      session.P = this.sheetPoint(x, y);
    }
    const now = performance.now();
    const first = session.samples[0];
    if (first && Math.abs(x - first.x) > 4) session.moved = true;
    session.samples.push({ x, t: now });
    if (session.samples.length > 6) session.samples.shift();
    this.schedule(session);
  }

  async release() {
    const session = this.session;
    if (!session || session.kind !== 'drag') return;
    session.released = true;
    if (!session.ready) return; // finished as soon as the textures are ready

    const layout = this.s.layout!;
    const a = session.samples[0];
    const b = session.samples[session.samples.length - 1];
    const vx = a && b && b.t > a.t ? (b.x - a.x) / (b.t - a.t) : 0;
    const progress = session.curl?.progress ?? 0;
    const forward = session.flip.dir === 'next';

    let complete: boolean;
    if (!session.moved) complete = true; // a click on a corner turns the page
    else if (forward) complete = vx < -0.45 || (progress > 0.45 && vx < 0.4);
    else complete = vx > 0.45 || (progress < 0.55 && vx > -0.4);

    const target = complete === forward ? session.flatLeft : session.flatRight;
    const distance = Math.hypot(target.x - session.P.x, target.y - session.P.y);
    const stiff = isStiff(layout.mode, session.flip.front);
    if (complete) play(stiff ? 'cover' : 'flip', Math.min(1.2, 0.6 + Math.abs(vx)));
    session.kind = 'auto';
    await this.tween(session, target, Math.min(560, Math.max(200, (distance / layout.W) * 420)), 0, easeOut);
    this.finish(session, complete);
  }
}

export const flipController = new FlipController();
export type { Layout };

if (typeof window !== 'undefined' && process.env.NODE_ENV !== 'production') {
  (window as unknown as { __flip: FlipController }).__flip = flipController;
}
