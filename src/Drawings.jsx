/* One drawing per subject. None is a site plan: they illustrate the sentence beside them. */
import { Block, Scene, clamp, d, near, view } from './iso.jsx';
import { HOMES, PLAN } from './data.js';

const byDepth = (a, b) => a.depthKey - b.depthKey;

function Tree({ p, x, y, size }) {
  const [bx, by] = p(x, y);
  const r = p.unit * 0.3 * size;
  return (
    <g className="tree">
      <path d={`M${bx.toFixed(1)} ${by.toFixed(1)}v${(-r * 1.2).toFixed(1)}`} />
      <ellipse cx={bx.toFixed(1)} cy={(by - r * 1.9).toFixed(1)} rx={r.toFixed(1)} ry={(r * 1.15).toFixed(1)} />
    </g>
  );
}

/* Floor lines on the two faces we can see. */
function Floors({ p, x, y, w, depth, h, gap = 0.42 }) {
  const lines = [];
  for (let z = gap; z < h - 0.15; z += gap) {
    lines.push(<path key={z} className="line lo" d={d([p(x + w, y + 0.2, z), p(x + w, y + depth - 0.2, z)], false)} />);
    lines.push(<path key={`f${z}`} className="line lo" d={d([p(x + w - 0.2, y + depth, z), p(x + 0.2, y + depth, z)], false)} />);
  }
  return lines;
}

/* Government-planned township: roads first, then sectors laid out on a grid. */
export function TownPlan({ className }) {
  const p = view(20, 200, 176);
  const spots = [0.85, 2.1, 3.35];
  const quadrants = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ];
  return (
    <Scene
      className={className}
      label="A planned town: two main roads divide it into sectors. The blocks near the pointer rise."
      rest={{ x: 2.6, y: -2.6, on: 0.45 }}
      follow={(sx, sy) => {
        const [x, y] = p.ground(sx, sy);
        return { x: clamp(x, -5, 5), y: clamp(y, -5, 5), on: 1 };
      }}
    >
      {(s) => {
        const items = [];
        quadrants.forEach(([qx, qy], q) => {
          spots.forEach((a, i) => {
            spots.forEach((b, j) => {
              const x = qx > 0 ? a : -a - 0.95;
              const y = qy > 0 ? b : -b - 0.95;
              const lift = near(x + 0.47 - s.x, y + 0.47 - s.y, 3.4) * s.on;
              const depthKey = x + y;
              if (q === 3) {
                if ((i + j) % 2 === 0) items.push({ depthKey, node: <Tree key={`${q}${i}${j}`} p={p} x={x + 0.47} y={y + 0.47} size={1 + lift * 0.8} /> });
                return;
              }
              const h = 0.3 + ((i * 2 + j + q) % 3) * 0.16 + lift * 2.4;
              items.push({ depthKey, node: <Block key={`${q}${i}${j}`} p={p} x={x} y={y} w={0.95} depth={0.95} h={h} tone={lift > 0.45 ? 'hi' : ''} /> });
            });
          });
        });
        return (
          <>
            <Block p={p} x={-4.8} y={-4.8} w={9.6} depth={9.6} z={-0.35} h={0.35} r={0.6} rim={false} />
            <path className="lawn" d={d([p(-4.5, 0.65), p(-0.65, 0.65), p(-0.65, 4.5), p(-4.5, 4.5)])} />
            <path className="line mid dash" d={d([p(-4.6, 0), p(4.6, 0)], false)} />
            <path className="line mid dash" d={d([p(0, -4.6), p(0, 4.6)], false)} />
            {items.sort(byDepth).map((item) => item.node)}
          </>
        );
      }}
    </Scene>
  );
}

/* 0 km from Delhi: the township starts where Delhi ends, on one road. */
export function DelhiBorder({ className }) {
  const p = view(21, 200, 150);
  const label = (x, y, text, tone = '') => {
    const [sx, sy] = p(x, y);
    return (
      <text className={tone} x={sx.toFixed(1)} y={sy.toFixed(1)} textAnchor="middle">
        {text}
      </text>
    );
  };
  return (
    <Scene
      className={className}
      label="A highway runs from Delhi straight into Tronica City, which starts at the border. The car follows the pointer."
      rest={{ car: -2.4 }}
      follow={(sx, sy) => ({ car: clamp(p.ground(sx, sy)[0], -5.2, 4.4) })}
    >
      {(s) => {
        const arrived = clamp(s.car / 2.5 + 0.2, 0, 1);
        const delhi = [
          [-5.6, -3, 1, 1, 0.55],
          [-4.2, -3, 1.1, 1, 0.9],
          [-2.7, -2.6, 1, 1.2, 0.5],
          [-5.6, -1.8, 0.9, 0.8, 0.4],
          [-1.4, -3, 0.9, 1, 0.75],
          [-5.6, 1.3, 1, 1, 0.45],
          [-1.5, 1.4, 1, 1.1, 0.6],
        ];
        const city = [
          [0.35, -3, 1.3, 1.5, 2.1],
          [2.2, -3, 1.3, 1.5, 2.5],
          [4.1, -3, 1.3, 1.5, 1.9],
          [0.35, 1.3, 1.3, 1.5, 1.2],
          [2.2, 1.3, 1.3, 1.5, 1.5],
        ];
        const items = [
          ...delhi.map(([x, y, w, depth, h], i) => ({ depthKey: x + y, node: <Block key={`d${i}`} p={p} x={x} y={y} w={w} depth={depth} h={h} /> })),
          ...city.map(([x, y, w, depth, h], i) => ({
            depthKey: x + y,
            node: (
              <g key={`c${i}`}>
                <Block p={p} x={x} y={y} w={w} depth={depth} h={h + arrived * 0.45} tone={arrived > 0.6 ? 'hi' : ''} />
                <Floors p={p} x={x} y={y} w={w} depth={depth} h={h + arrived * 0.45} />
              </g>
            ),
          })),
          /* Akshardham, drawn as three tiers and a finial. */
          {
            depthKey: -2.6,
            node: (
              <g key="temple">
                <Block p={p} x={-4} y={1.2} w={1.9} depth={1.7} h={0.45} />
                <Block p={p} x={-3.7} y={1.45} w={1.3} depth={1.2} z={0.45} h={0.45} />
                <Block p={p} x={-3.4} y={1.7} w={0.7} depth={0.7} z={0.9} h={0.45} r={0.35} />
                <path className="line hi" d={d([p(-3.05, 2.05, 1.35), p(-3.05, 2.05, 2)], false)} />
              </g>
            ),
          },
          {
            depthKey: s.car + 0.1,
            node: (
              <g key="car" className="car">
                <Block p={p} x={s.car} y={-0.45} w={1.5} depth={0.9} z={0.1} h={0.42} r={0.26} rim={false} />
                <Block p={p} x={s.car + 0.34} y={-0.38} w={0.75} depth={0.76} z={0.52} h={0.36} r={0.22} rim={false} />
              </g>
            ),
          },
        ];
        return (
          <>
            <Block p={p} x={-6} y={-3.4} w={12} depth={6.8} z={-0.35} h={0.35} r={0.5} rim={false} />
            <path className="line mid" d={d([p(-6, -0.75), p(6, -0.75)], false)} />
            <path className="line mid" d={d([p(-6, 0.75), p(6, 0.75)], false)} />
            <path className="line lo dash" d={d([p(-5.8, 0), p(5.8, 0)], false)} />
            <path className="line hi dash" d={d([p(0, -3.4), p(0, 3.8)], false)} />
            {items.sort(byDepth).map((item) => item.node)}
            {label(-4.6, 5.4, 'Delhi')}
            {label(0.2, 5.6, '0 km', 'accent')}
            {label(5.4, 5.8, 'Tronica City')}
          </>
        );
      }}
    </Scene>
  );
}

/* 70% open green: six towers on 30 of the plot's 100 squares, the rest left open. */
export function GreenPark({ className }) {
  const p = view(20, 200, 184);
  const towers = [
    [-4.75, -4.75, 2.5, 2, 2.6],
    [-1.25, -4.75, 2.5, 2, 3.1],
    [2.25, -4.75, 2.5, 2, 2.4],
    [-4.75, -1.5, 2, 2.5, 2.8],
    [-4.75, 2.25, 2, 2.5, 2.1],
    [2.75, -1.5, 2, 2.5, 1.6],
  ];
  const trees = [
    [-2, -2], [-0.7, -2.1], [0.7, -1.9], [1.9, -1.8], [-2.1, -0.6], [-0.8, -0.8], [2.1, 1.9], [-2, 0.8], [-1.9, 2.3],
    [-2.1, 3.9], [-0.6, 2.9], [-0.3, 4.3], [1.1, 3.5], [2.4, 3.2], [2.5, 4.4], [3.9, 2.4], [3.6, 3.9], [4.4, 1.2],
    [3.8, -0.2], [0.9, -0.6], [-0.9, 1.1],
  ];
  const circle = (cx, cy, r) =>
    d(Array.from({ length: 36 }, (_, i) => p(cx + r * Math.cos((i * Math.PI) / 18), cy + r * Math.sin((i * Math.PI) / 18))));
  return (
    <Scene
      className={className}
      label="Towers stand along two edges and a wide park fills the rest. The trees near the pointer grow."
      rest={{ x: 1.5, y: 2.5, on: 0.3 }}
      follow={(sx, sy) => {
        const [x, y] = p.ground(sx, sy);
        return { x: clamp(x, -4, 5), y: clamp(y, -4, 5), on: 1 };
      }}
    >
      {(s) => (
        <>
          <Block p={p} x={-5} y={-5} w={10} depth={10} z={-0.35} h={0.35} r={0.6} rim={false} />
          <path className="lawn" d={d([p(-2.5, -2.5), p(4.7, -2.5), p(4.7, 4.7), p(-2.5, 4.7)])} />
          <path className="path" d={circle(1, 1.2, 1.55)} />
          <path className="water" d={circle(1, 1.2, 1)} />
          {[
            ...towers.map(([x, y, w, depth, h], i) => ({
              depthKey: x + y + 0.6,
              node: (
                <g key={`t${i}`}>
                  <Block p={p} x={x} y={y} w={w} depth={depth} h={h} />
                  <Floors p={p} x={x} y={y} w={w} depth={depth} h={h} />
                </g>
              ),
            })),
            ...trees.map(([x, y], i) => ({
              depthKey: x + y,
              node: <Tree key={i} p={p} x={x} y={y} size={1 + near(x - s.x, y - s.y, 3) * s.on * 1.1} />,
            })),
          ]
            .sort(byDepth)
            .map((item) => item.node)}
        </>
      )}
    </Scene>
  );
}

/* Mivan: walls and slab cast inside aluminium panels, which then move up a floor. */
export function Formwork({ className }) {
  const p = view(27, 190, 222);
  const [x, y, w, depth, floor] = [-2.1, -1.2, 3.2, 2.4, 0.5];
  const panel = (from, to, z, key) => {
    const at = (t, height) => p(from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, height);
    return (
      <g key={key} className="hi">
        <path className="kit" d={d([at(0, z), at(1, z), at(1, z + 0.62), at(0, z + 0.62)])} />
        <path className="line" d={[0.25, 0.5, 0.75].map((t) => d([at(t, z), at(t, z + 0.62)], false)).join('')} />
        <path className="line" d={d([at(0, z + 0.31), at(1, z + 0.31)], false)} />
      </g>
    );
  };
  return (
    <Scene
      className={className}
      label="A tower being cast floor by floor inside aluminium panels, with a crane beside it. Moving up adds floors."
      rest={{ n: 5, t: 0.75 }}
      follow={(sx, sy) => ({ n: clamp(2 + ((280 - sy) / 220) * 7, 2, 9), t: clamp((sx - 60) / 280, 0, 1) })}
    >
      {(s) => {
        const top = s.n * floor;
        const full = Math.floor(s.n);
        const rest = top - full * floor;
        const [a, b, c, e] = [
          [x, y],
          [x + w, y],
          [x + w, y + depth],
          [x, y + depth],
        ];
        /* The jib runs from the mast towards the tower; the trolley slides along it. */
        const mast = [2.6, -2.3];
        const reach = [x + 0.6, 0.3];
        const at = [mast[0] + (reach[0] - mast[0]) * s.t, mast[1] + (reach[1] - mast[1]) * s.t];
        const jib = 6.3;
        const load = Math.min(top + 1.5, jib - 0.9);
        return (
          <>
            <Block p={p} x={-3.4} y={-2.9} w={6.8} depth={5.8} z={-0.3} h={0.3} r={0.5} rim={false} />
            <Block p={p} x={mast[0] - 0.3} y={mast[1] - 0.3} w={0.6} depth={0.6} h={jib} r={0.06} rim={false} />
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} className="line lo" d={d([p(mast[0] + 0.3, mast[1] - 0.3, i * 0.75), p(mast[0] + 0.3, mast[1] + 0.3, i * 0.75 + 0.75)], false)} />
            ))}
            {Array.from({ length: full }, (_, i) => (
              <g key={i}>
                <Block p={p} x={x} y={y} w={w} depth={depth} z={i * floor} h={floor} r={0.08} rim={false} />
                {[0.3, 1.25, 2.2].map((o) => (
                  <path key={o} className="line mid" d={d([p(x + o, y + depth, i * floor + 0.13), p(x + o + 0.55, y + depth, i * floor + 0.13), p(x + o + 0.55, y + depth, i * floor + 0.38), p(x + o, y + depth, i * floor + 0.38)])} />
                ))}
                {[0.35, 1.45].map((o) => (
                  <path key={o} className="line mid" d={d([p(x + w, y + o, i * floor + 0.13), p(x + w, y + o + 0.6, i * floor + 0.13), p(x + w, y + o + 0.6, i * floor + 0.38), p(x + w, y + o, i * floor + 0.38)])} />
                ))}
              </g>
            ))}
            {rest > 0.02 && <Block p={p} x={x} y={y} w={w} depth={depth} z={full * floor} h={rest} r={0.08} rim={false} />}
            {panel(a, b, top, 'back')}
            {panel(a, e, top, 'side')}
            {panel(b, c, top, 'right')}
            {panel(e, c, top, 'front')}
            <path className="line" d={d([p(mast[0] + 0.9, mast[1] - 0.6, jib), p(mast[0], mast[1], jib), p(reach[0], reach[1], jib)], false)} />
            <path className="line lo" d={d([p(mast[0] + 0.9, mast[1] - 0.6, jib), p(mast[0], mast[1], jib + 0.8), p(reach[0], reach[1], jib)], false)} />
            <path className="line mid" d={d([p(mast[0], mast[1], jib), p(mast[0], mast[1], jib + 0.8)], false)} />
            <path className="line mid" d={d([p(at[0], at[1], jib), p(at[0], at[1], load + 0.12)], false)} />
            <g className="hi">
              <Block p={p} x={at[0] - 0.45} y={at[1] - 0.12} w={0.9} depth={0.24} z={load - 0.4} h={0.52} r={0.05} rim={false} />
            </g>
          </>
        );
      }}
    </Scene>
  );
}

/* Site visit: a pin that goes wherever you point. */
export function SitePin({ className }) {
  const p = view(22, 200, 196);
  const cells = Array.from({ length: 7 }, (_, i) => -3.95 + i * 1.15);
  return (
    <Scene
      className={className}
      label="A map pin over the township. It moves to the block under the pointer."
      rest={{ x: 0.4, y: 0.4, on: 0.6 }}
      follow={(sx, sy) => {
        const [x, y] = p.ground(sx, sy);
        return { x: clamp(x, -3.6, 3.6), y: clamp(y, -3.6, 3.6), on: 1 };
      }}
    >
      {(s) => {
        const [px, py] = p(s.x, s.y, 0.7 + s.on * 1.8);
        return (
          <>
            <Block p={p} x={-4.4} y={-4.4} w={8.8} depth={8.8} z={-0.35} h={0.35} r={0.6} rim={false} />
            {cells
              .flatMap((x) => cells.map((y) => ({ x, y, depthKey: x + y })))
              .sort(byDepth)
              .map(({ x, y }) => {
                const lift = near(x + 0.4 - s.x, y + 0.4 - s.y, 1.6) * s.on;
                return <Block key={`${x},${y}`} p={p} x={x} y={y} w={0.82} depth={0.82} h={0.25 + lift * 1.6} tone={lift > 0.55 ? 'hi' : ''} />;
              })}
            <g transform={`translate(${px.toFixed(1)} ${(py - 6).toFixed(1)})`}>
              <path className="pin" d="M0 0C-7 -16 -22 -28 -22 -46a22 22 0 0 1 44 0C22 -28 7 -16 0 0Z" />
              <circle className="pin__eye" cx="0" cy="-46" r="8" />
            </g>
          </>
        );
      }}
    </Scene>
  );
}

/* Overview: one tower. The pointer's height picks a floor, and the floors above lift off it. */
export function TowerFloors({ className }) {
  const p = view(27, 200, 218);
  const floors = 7;
  const [x, y, w, depth, step] = [-1.7, -1.5, 3.2, 2.8, 0.58];
  const trees = [
    [-3.2, 1.6], [-2.2, 2.7], [2.7, -2.2], [3.1, -0.9], [2.6, 2.4],
  ];
  return (
    <Scene
      className={className}
      label="An apartment tower. The floor level with the pointer lights up and the floors above lift off it."
      rest={{ f: 3 }}
      follow={(sx, sy) => ({ f: clamp((250 - sy) / (27 * step), 0, floors - 1) })}
    >
      {(s) => (
        <>
          <Block p={p} x={-4} y={-3.6} w={8} depth={7.2} z={-0.35} h={0.35} r={0.6} rim={false} />
          {Array.from({ length: floors }, (_, i) => {
            const z = i * step + clamp(i - s.f, 0, 1) * 0.75;
            return (
              <g key={i} className={Math.abs(i - s.f) < 0.5 ? 'hi' : ''}>
                <Block p={p} x={x} y={y} w={w} depth={depth} z={z} h={step - 0.08} r={0.1} />
                {[0.35, 1.3, 2.25].map((o) => (
                  <path key={o} className="line" d={d([p(x + o, y + depth, z + 0.14), p(x + o + 0.55, y + depth, z + 0.14), p(x + o + 0.55, y + depth, z + 0.38), p(x + o, y + depth, z + 0.38)])} />
                ))}
                {[0.4, 1.6].map((o) => (
                  <path key={o} className="line" d={d([p(x + w, y + o, z + 0.14), p(x + w, y + o + 0.75, z + 0.14), p(x + w, y + o + 0.75, z + 0.38), p(x + w, y + o, z + 0.38)])} />
                ))}
              </g>
            );
          })}
          {trees.map(([tx, ty]) => (
            <Tree key={`${tx},${ty}`} p={p} x={tx} y={ty} size={1.1} />
          ))}
        </>
      )}
    </Scene>
  );
}

/* Price and plans: four sketches sized by floor area. These are not floor plans. */
export function Layouts({ className }) {
  const p = view(23, 200, 138);
  const spots = [
    [-2.4, -2.4],
    [2.4, -2.4],
    [-2.4, 2.4],
    [2.4, 2.4],
  ];
  /* Inner walls as [x, y, width, depth] in fractions of the slab: more rooms, more walls. */
  const walls = [
    [[0.5, 0, 0.04, 1], [0, 0.55, 0.5, 0.04]],
    [[0.5, 0, 0.04, 1], [0, 0.55, 0.5, 0.04], [0.5, 0.66, 0.5, 0.04]],
    [[0.34, 0, 0.04, 0.6], [0.67, 0, 0.04, 0.6], [0, 0.6, 1, 0.04]],
    [[0.34, 0, 0.04, 0.6], [0.67, 0, 0.04, 0.6], [0, 0.6, 1, 0.04], [0.67, 0.6, 0.04, 0.4]],
  ];
  const corners = spots.map(([cx, cy]) => p(cx, cy));
  return (
    <Scene
      className={className}
      label={`Four sketches of the layouts, sized by floor area: ${HOMES.map((h) => `${h.name}, ${h.area} square feet`).join('; ')}. Not floor plans.`}
      rest={{ x: corners[3][0], y: corners[3][1] }}
      follow={(x, y) => ({ x, y })}
    >
      {(s) => {
        const gap = corners.map(([cx, cy]) => Math.hypot(cx - s.x, cy - s.y));
        const picked = gap.indexOf(Math.min(...gap));
        return (
          <>
            {[0, 1, 2, 3]
              .sort((a, b) => spots[a][0] + spots[a][1] - (spots[b][0] + spots[b][1]))
              .map((i) => {
                const side = 4.2 * Math.sqrt(HOMES[i].area / HOMES.at(-1).area);
                const [x0, y0] = [spots[i][0] - side / 2, spots[i][1] - side / 2];
                const lift = clamp(1 - gap[i] / 110, 0, 1);
                const z = lift * 0.45;
                return (
                  <g key={HOMES[i].id} className={picked === i ? 'hi' : ''}>
                    <Block p={p} x={x0} y={y0} w={side} depth={side} z={z} h={0.2} r={0.12} rim={false} />
                    {walls[i].map(([wx, wy, ww, wd], k) => (
                      <Block key={k} p={p} x={x0 + wx * side} y={y0 + wy * side} w={Math.max(ww * side, 0.12)} depth={Math.max(wd * side, 0.12)} z={z + 0.2} h={0.18 + lift * 0.75} r={0.02} rim={false} />
                    ))}
                  </g>
                );
              })}
            <text x="200" y="308" textAnchor="middle">
              {HOMES[picked].name}, {HOMES[picked].area.toLocaleString('en-IN')} sq. ft.
            </text>
          </>
        );
      }}
    </Scene>
  );
}

/* Payment plan: a stack of coins for each stage, as tall as the share paid by then. */
export function CoinStacks({ className }) {
  const p = view(30, 200, 236);
  const paid = PLAN.reduce((list, step) => [...list, (list.at(-1) ?? 0) + step.share], []);
  const spot = (i) => (i - 2) * 1.3;
  return (
    <Scene
      className={className}
      label={`Five stacks of coins showing the share paid by each stage: ${PLAN.map((step, i) => `${step.stage}, ${paid[i]} percent`).join('; ')}.`}
      rest={{ at: 2 }}
      follow={(sx) => ({ at: clamp((sx - 200) / 67.5 + 2, 0, 4) })}
    >
      {(s) => {
        const picked = Math.round(s.at);
        return (
          <>
            {PLAN.map((step, i) => (
              <g key={step.id} className={i <= picked ? 'hi' : ''}>
                {Array.from({ length: Math.round(paid[i] / 5) }, (_, k) => (
                  <Block key={k} p={p} x={spot(i) - 0.6} y={-spot(i) - 0.6} w={1.2} depth={1.2} z={k * 0.19 + near(i - s.at, 0, 0.5) * 0.5} h={0.15} r={0.6} rim={false} />
                ))}
              </g>
            ))}
            <text x="200" y="292" textAnchor="middle">
              {paid[picked]}% paid: {PLAN[picked].stage}
            </text>
          </>
        );
      }}
    </Scene>
  );
}

/* Amenities: a pool with loungers. Ripples and a ball follow the pointer across the water. */
export function PoolSide({ className }) {
  const p = view(26, 200, 164);
  const circle = (cx, cy, r, z = 0) =>
    d(Array.from({ length: 36 }, (_, i) => p(cx + r * Math.cos((i * Math.PI) / 18), cy + r * Math.sin((i * Math.PI) / 18), z)));
  const water = d([p(-2.6, -1.8), p(2.6, -1.8), p(2.6, 1.8), p(-2.6, 1.8)]);
  const lounger = (x, y, key) => (
    <g key={key}>
      <Block p={p} x={x} y={y} w={1.3} depth={0.6} h={0.22} r={0.1} rim={false} />
      <Block p={p} x={x} y={y} w={0.4} depth={0.6} z={0.22} h={0.24} r={0.1} rim={false} />
    </g>
  );
  const umbrella = (x, y) => (
    <g className="hi">
      <path className="line" d={d([p(x, y), p(x, y, 1.9)], false)} />
      <path d={circle(x, y, 0.95, 1.75)} />
      <path className="line" d={[0, 1, 2, 3, 4, 5].map((i) => d([p(x, y, 2.15), p(x + 0.95 * Math.cos(i), y + 0.95 * Math.sin(i), 1.75)], false)).join('')} />
    </g>
  );
  return (
    <Scene
      className={className}
      label="A swimming pool with loungers and an umbrella. Ripples and a ball follow the pointer across the water."
      rest={{ x: 0.6, y: 0.2 }}
      follow={(sx, sy) => {
        const [x, y] = p.ground(sx, sy);
        return { x: clamp(x, -2.1, 2.1), y: clamp(y, -1.3, 1.3) };
      }}
    >
      {(s) => (
        <>
          <Block p={p} x={-4.3} y={-3.6} w={8.6} depth={7.2} z={-0.35} h={0.35} r={0.6} rim={false} />
          {lounger(-2.4, -3, 'a')}
          {lounger(-0.6, -3, 'b')}
          {lounger(1.2, -3, 'c')}
          <clipPath id="pool-water">
            <path d={water} />
          </clipPath>
          <path className="water" d={water} />
          <g clipPath="url(#pool-water)">
            {[0.5, 0.95, 1.45].map((r) => (
              <path key={r} className="line mid" d={circle(s.x, s.y, r)} />
            ))}
          </g>
          <g className="ball">
            <circle cx={p(s.x, s.y, 0.28)[0].toFixed(1)} cy={p(s.x, s.y, 0.28)[1].toFixed(1)} r="9" />
          </g>
          {umbrella(-3.4, 0.4)}
          {lounger(-3.8, 1.5, 'd')}
          {lounger(-1.4, 2.5, 'e')}
          <Tree p={p} x={3.6} y={-2.8} size={1.4} />
          <Tree p={p} x={3.5} y={2.6} size={1.4} />
        </>
      )}
    </Scene>
  );
}
