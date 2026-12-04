import { useEffect, useRef, useState } from "react";

const CX = 160;
const CY = 158;
const CORNER = 5;
const rings = [
  { label: "Completed", pct: 51, r: 131, w: 42, color: "#227D53" },
  { label: "In Progress", pct: 35, r: 86, w: 38, color: "#155234" },
  { label: "Pending", pct: 14, r: 43, w: 38, color: "#5FBD92" },
];

const DRAW_MS = 900;
const STAGGER_MS = 140;
const TOTAL_MS = DRAW_MS + STAGGER_MS * (rings.length - 1);

const pt = (R, a) => [CX - R * Math.cos(a), CY - R * Math.sin(a)];
const f = (n) => n.toFixed(3);

const sectorPath = (r, w, theta, c = CORNER) => {
  const Ro = r + w / 2;
  const Ri = r - w / 2;
  const dO = Math.asin(c / (Ro - c));
  const dI = Math.asin(c / (Ri + c));
  const lO = Math.sqrt((Ro - c) ** 2 - c ** 2);
  const lI = Math.sqrt((Ri + c) ** 2 - c ** 2);

  const P1 = pt(lO, 0);
  const P2 = pt(Ro, dO);
  const P3 = pt(Ro, theta - dO);
  const P4 = pt(lO, theta);
  const P5 = pt(lI, theta);
  const P6 = pt(Ri, theta - dI);
  const P7 = pt(Ri, dI);
  const P8 = pt(lI, 0);
  const s = (p) => `${f(p[0])} ${f(p[1])}`;

  return [
    `M ${s(P1)}`,
    `A ${c} ${c} 0 0 1 ${s(P2)}`,
    `A ${Ro} ${Ro} 0 0 1 ${s(P3)}`,
    `A ${c} ${c} 0 0 1 ${s(P4)}`,
    `L ${s(P5)}`,
    `A ${c} ${c} 0 0 1 ${s(P6)}`,
    `A ${Ri} ${Ri} 0 0 0 ${s(P7)}`,
    `A ${c} ${c} 0 0 1 ${s(P8)}`,
    "Z",
  ].join(" ");
};

const minTheta = (r, w, c = CORNER) =>
  2 * Math.max(Math.asin(c / (r + w / 2 - c)), Math.asin(c / (r - w / 2 + c))) +
  0.002;

const labelPos = ({ pct, r }, i) => {
  const offset = i === 2 ? 30 : 13;
  const phi = ((pct / 100) * 180 + offset) * (Math.PI / 180);
  return { x: CX - r * Math.cos(phi), y: CY - r * Math.sin(phi) };
};

const easeOut = (t) => 1 - Math.pow(1 - t, 3);

const ProjectProgress = () => {
  const wrapRef = useRef(null);
  const [elapsed, setElapsed] = useState(0);
  const [active, setActive] = useState(null);
  const [tip, setTip] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setElapsed(TOTAL_MS);
      return;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const e = Math.min(now - start, TOTAL_MS);
      setElapsed(e);
      if (e < TOTAL_MS) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const move = (e, label) => {
    const box = wrapRef.current?.getBoundingClientRect();
    if (!box) return;
    setActive(label);
    setTip({ x: e.clientX - box.left, y: e.clientY - box.top });
  };

  const activeRing = rings.find((r) => r.label === active);

  return (
    <div className="card bg-white relative p-3.75! xl:h-60.25">
      <h2 className="text-[18px] font-medium leading-100 sm:text-[19px]">
        Project Progress
      </h2>

      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] leading-120 sm:absolute sm:right-4 sm:top-12 sm:mt-0 sm:flex-col sm:gap-y-2">
        {rings.map((r) => (
          <li
            key={r.label}
            onMouseEnter={() => setActive(r.label)}
            onMouseLeave={() => setActive(null)}
            className={`flex cursor-default items-center gap-2 transition-opacity duration-200 ${
              active && active !== r.label ? "opacity-40" : "opacity-100"
            }`}
          >
            <span
              className="h-2.5 w-2.5 rounded-full transition-transform duration-200"
              style={{
                background: r.color,
                transform: active === r.label ? "scale(1.35)" : "scale(1)",
              }}
            />
            {r.label}
          </li>
        ))}
      </ul>

      <div
        ref={wrapRef}
        className="relative mx-auto mt-3 w-full max-w-[320px] sm:mx-0 sm:ml-0.5"
      >
        <svg
          viewBox="0 0 320 166"
          role="img"
          aria-label="Project progress: 51% completed, 35% in progress, 14% pending"
          className="block w-full overflow-visible"
        >
          {rings.map((ring, i) => {
            const isActive = active === ring.label;
            const dimmed = active && !isActive;

            const t = Math.min(
              Math.max((elapsed - i * STAGGER_MS) / DRAW_MS, 0),
              1,
            );
            const full = (ring.pct / 100) * Math.PI;
            const theta = full * easeOut(t);
            const visible = theta > minTheta(ring.r, ring.w);

            return (
              <g
                key={ring.label}
                onPointerMove={(e) => move(e, ring.label)}
                onPointerLeave={() => setActive(null)}
                className="cursor-pointer"
                style={{
                  opacity: dimmed ? 0.35 : 1,
                  transition: "opacity 200ms ease",
                }}
              >
                <path
                  d={sectorPath(ring.r, ring.w, Math.PI)}
                  fill="var(--color-track, #f3f3f3)"
                />
                {visible && (
                  <path
                    d={sectorPath(ring.r, ring.w, theta)}
                    fill={ring.color}
                    style={{
                      filter: isActive
                        ? `brightness(1.08) drop-shadow(0 3px 6px ${ring.color}80)`
                        : "none",
                      transition: "filter 200ms ease",
                    }}
                  />
                )}
              </g>
            );
          })}

          {/* % labels */}
          {rings.map((ring, i) => {
            const p = labelPos(ring, i);
            const dimmed = active && active !== ring.label;
            const done = elapsed >= DRAW_MS * 0.8 + i * STAGGER_MS;
            return (
              <text
                key={ring.label}
                x={p.x}
                y={p.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="15"
                fontWeight="500"
                fill="#0d0d0d"
                pointerEvents="none"
                style={{
                  opacity: done ? (dimmed ? 0.3 : 1) : 0,
                  transition: "opacity 300ms ease",
                }}
              >
                {ring.pct}%
              </text>
            );
          })}
        </svg>

        <div
          role="status"
          className="pointer-events-none absolute z-10 flex items-center gap-2 whitespace-nowrap rounded-md bg-ink/90 px-2.5 py-1.5 text-[13px] font-medium text-white shadow-lg backdrop-blur-sm transition-opacity duration-150"
          style={{
            left: tip.x,
            top: tip.y,
            opacity: activeRing ? 1 : 0,
            transform: "translate(-50%, calc(-100% - 12px))",
          }}
        >
          {activeRing && (
            <>
              <span
                className="h-2.5 w-2.5 rounded-[3px]"
                style={{ background: activeRing.color }}
              />
              <span className="text-white/70">{activeRing.label}</span>
              <span>{activeRing.pct}%</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectProgress;
