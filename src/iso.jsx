/* A very small isometric kit: project, draw rounded blocks, and ease towards the pointer. */
import { useCallback, useEffect, useRef, useState } from 'react';

const COS = Math.cos(Math.PI / 6);

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
export const near = (dx, dy, spread) => Math.exp(-(dx * dx + dy * dy) / spread);

/* World (x, y on the ground, z up) to the 400 x 320 drawing, and back onto the ground. */
export function view(unit, ox, oy) {
  const p = (x, y, z = 0) => [ox + (x - y) * COS * unit, oy + (x + y) * 0.5 * unit - z * unit];
  p.ground = (sx, sy) => {
    const X = (sx - ox) / unit;
    const Y = (sy - oy) / unit;
    return [(X / COS + 2 * Y) / 2, (2 * Y - X / COS) / 2];
  };
  p.unit = unit;
  return p;
}

export const d = (points, closed = true) =>
  points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('') + (closed ? 'Z' : '');

function ring(x, y, w, depth, r) {
  const radius = Math.min(r, w / 2, depth / 2);
  const corners = [
    [x + radius, y + radius, 180],
    [x + w - radius, y + radius, 270],
    [x + w - radius, y + depth - radius, 0],
    [x + radius, y + depth - radius, 90],
  ];
  return corners.flatMap(([cx, cy, from]) =>
    [0, 22.5, 45, 67.5, 90].map((step) => {
      const a = ((from + step) * Math.PI) / 180;
      return [cx + radius * Math.cos(a), cy + radius * Math.sin(a)];
    }),
  );
}

/* A rounded block: the two faces toward the viewer, then the lid, with a rim line on top. */
export function Block({ p, x, y, w, depth, z = 0, h, r = 0.18, tone = '', rim = true }) {
  const base = ring(x, y, w, depth, r);
  const top = base.map(([a, b]) => p(a, b, z + h));
  const bottom = base.map(([a, b]) => p(a, b, z));
  let left = 0;
  let right = 0;
  top.forEach(([sx], i) => {
    if (sx < top[left][0]) left = i;
    if (sx > top[right][0]) right = i;
  });
  const front = [];
  for (let i = right; ; i = (i + 1) % top.length) {
    front.push(i);
    if (i === left) break;
  }
  return (
    <g className={tone}>
      <path d={d([...front.map((i) => top[i]), ...[...front].reverse().map((i) => bottom[i])])} />
      <path d={d(top)} />
      {rim && w > 0.5 && depth > 0.5 && (
        <path className="rim" d={d(ring(x + 0.12, y + 0.12, w - 0.24, depth - 0.24, r).map(([a, b]) => p(a, b, z + h)))} />
      )}
    </g>
  );
}

/* Eases a set of numbers towards where the pointer asks them to be. Still when reduced motion is set. */
function useEased(rest) {
  const [now, setNow] = useState(rest);
  const current = useRef(rest);
  const target = useRef(rest);
  const frame = useRef(0);

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    },
    [],
  );

  const aim = useCallback((next) => {
    target.current = next;
    if (frame.current) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = () => {
      let moving = false;
      const eased = {};
      for (const key of Object.keys(target.current)) {
        const gap = target.current[key] - current.current[key];
        if (!still && Math.abs(gap) > 0.004) {
          eased[key] = current.current[key] + gap * 0.13;
          moving = true;
        } else eased[key] = target.current[key];
      }
      current.current = eased;
      setNow(eased);
      frame.current = moving ? requestAnimationFrame(step) : 0;
    };
    frame.current = requestAnimationFrame(step);
  }, []);

  return [now, aim];
}

/* The frame every drawing shares. `follow` turns a pointer position into the values to ease towards. */
export function Scene({ label, className = '', rest, follow, children }) {
  const [state, aim] = useEased(rest);
  const move = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    aim(follow(((e.clientX - box.left) * 400) / box.width, ((e.clientY - box.top) * 320) / box.height));
  };
  return (
    <svg
      className={`iso ${className}`}
      viewBox="0 0 400 320"
      role="img"
      aria-label={label}
      onPointerMove={move}
      onPointerDown={move}
      // A finger leaves as soon as it lifts, so only a mouse sends the drawing back to rest.
      onPointerLeave={(e) => e.pointerType === 'mouse' && aim(rest)}
    >
      {children(state)}
    </svg>
  );
}
