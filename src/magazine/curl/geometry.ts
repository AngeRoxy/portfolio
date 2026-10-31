/**
 * Page-curl geometry.
 *
 * Coordinates are in CSS pixels, in the frame of the turning sheet:
 * the spine is the line x = 0, the sheet rests on x ∈ [0, W], y ∈ [0, H] (y down).
 * A sheet that is fully turned lies mirrored on x ∈ [-W, 0].
 *
 * The paper is wrapped around a cylinder of radius R whose axis is the fold line.
 * Points beyond the fold (dot(p - origin, normal) > 0) leave the table, roll over
 * the cylinder and come back flat, upside down, at height 2R.
 */

export interface Vec2 {
  x: number;
  y: number;
}

export interface Curl {
  /** A point of the fold line. */
  origin: Vec2;
  /** Unit vector perpendicular to the fold, pointing towards the lifted side. */
  normal: Vec2;
  /** Radius of the paper roll, in px. */
  radius: number;
  /** 0 = sheet flat on the right, 1 = sheet fully turned on the left. */
  progress: number;
}

export const FLAT: Curl = { origin: { x: 1e6, y: 0 }, normal: { x: 1, y: 0 }, radius: 0, progress: 0 };

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function clampToCircle(p: Vec2, c: Vec2, r: number): Vec2 {
  const dx = p.x - c.x;
  const dy = p.y - c.y;
  const d = Math.hypot(dx, dy);
  if (d <= r) return p;
  return { x: c.x + (dx / d) * r, y: c.y + (dy / d) * r };
}

/**
 * The sheet is bound to the spine: the grabbed point can never be further from a
 * spine point than it is on the flat sheet, otherwise the paper would tear.
 */
export function constrainPointer(p: Vec2, grab: Vec2, W: number, H: number): Vec2 {
  const anchors = [
    { c: { x: 0, y: grab.y }, r: W },
    { c: { x: 0, y: 0 }, r: Math.hypot(W, grab.y) },
    { c: { x: 0, y: H }, r: Math.hypot(W, H - grab.y) },
  ];
  let q = p;
  for (let i = 0; i < 3; i++) for (const a of anchors) q = clampToCircle(q, a.c, a.r);
  return q;
}

/**
 * Where should the fold be so that the grabbed point of the outer edge lands
 * exactly under the pointer?
 *
 * Folding maps a point at distance s from the fold line to -(s - πR) on the
 * other side. Solving for the grabbed point gives s = (D + πR) / 2, where D is
 * the distance between its rest position and the pointer.
 */
export function computeCurl(pointer: Vec2, grab: Vec2, W: number, H: number, maxRadius: number): Curl {
  const p = constrainPointer(pointer, grab, W, H);
  const dx = grab.x - p.x;
  const dy = grab.y - p.y;
  const D = Math.hypot(dx, dy);
  const progress = clamp((W - p.x) / (2 * W), 0, 1);
  if (D < 0.5) return { ...FLAT, progress: 0 };

  const normal = { x: dx / D, y: dy / D };

  // Stiff at the very start, softest mid-turn, flat again when it lands.
  const landing = clamp((1 - progress) / 0.18, 0, 1);
  const shape = 0.3 + 0.7 * Math.sin(Math.PI * Math.min(progress, 0.5));
  const radius = Math.min(maxRadius * shape * landing, D / Math.PI);

  const s = (D + Math.PI * radius) / 2;
  let origin = { x: grab.x - normal.x * s, y: grab.y - normal.y * s };

  // Never lift the spine itself.
  const spineLift = Math.max(
    (0 - origin.x) * normal.x + (0 - origin.y) * normal.y,
    (0 - origin.x) * normal.x + (H - origin.y) * normal.y,
  );
  if (spineLift > 0) origin = { x: origin.x + normal.x * spineLift, y: origin.y + normal.y * spineLift };

  return { origin, normal, radius, progress };
}

/** Rest position of the grabbed point for a sheet that is fully turned. */
export function turnedPosition(grab: Vec2): Vec2 {
  return { x: -grab.x, y: grab.y };
}
