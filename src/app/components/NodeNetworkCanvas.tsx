import { useEffect, useRef } from "react";
import { NODES, EDGES } from "../data";

const MONO = { fontFamily: "'JetBrains Mono', monospace" } as const;

/* ─── Types ─────────────────────────────────────────────── */
interface Camera {
  z: number;
  rotY: number;
  rotX: number;
}

interface Props {
  activeNodeId: string | null;
  scrollProgress: number; /* 0–1 */
}

/* ─── Perspective projection ─────────────────────────────── */
function project(
  x: number, y: number, z: number,
  camera: Camera,
  w: number, h: number
) {
  /* rotate Y */
  const ry = camera.rotY * (Math.PI / 180);
  const xr = x * Math.cos(ry) - z * Math.sin(ry);
  const zr = x * Math.sin(ry) + z * Math.cos(ry);

  /* rotate X */
  const rx = camera.rotX * (Math.PI / 180);
  const yr = y * Math.cos(rx) - zr * Math.sin(rx);
  const zrr = y * Math.sin(rx) + zr * Math.cos(rx);

  const fov = 2.2;
  const depth = fov + zrr - camera.z;
  const scale = fov / Math.max(depth, 0.1);

  return {
    sx: w / 2 + xr * scale * (Math.min(w, h) * 0.38),
    sy: h / 2 + yr * scale * (Math.min(w, h) * 0.38),
    scale: Math.max(scale, 0.01),
    depth,
  };
}

/* ─── Static SVG fallback ───────────────────────────────── */
export function NodeNetworkStatic() {
  const STATIC_NODES = [
    { id: "citizen", label: "Citizen", cx: 50, cy: 10 },
    { id: "operations", label: "Operations", cx: 84, cy: 36 },
    { id: "knowledge", label: "Knowledge", cx: 76, cy: 72 },
    { id: "infrastructure", label: "Infrastructure", cx: 24, cy: 72 },
    { id: "intelligence", label: "Intelligence", cx: 16, cy: 36 },
    { id: "decision", label: "Decision", cx: 50, cy: 50 },
    { id: "action", label: "Action", cx: 50, cy: 88 },
  ];
  const getNode = (id: string) => STATIC_NODES.find((n) => n.id === id)!;

  return (
    <div className="relative w-full max-w-lg mx-auto select-none" style={{ paddingBottom: "90%" }}>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        {EDGES.map(([from, to], i) => {
          const a = getNode(from);
          const b = getNode(to);
          return <line key={i} x1={a.cx} y1={a.cy} x2={b.cx} y2={b.cy} stroke="rgba(0,216,255,0.25)" strokeWidth={0.25} />;
        })}
        {STATIC_NODES.map((n) => {
          const isCenter = n.id === "decision";
          return (
            <g key={n.id}>
              <circle cx={n.cx} cy={n.cy} r={isCenter ? 4.5 : 2.8} fill="rgba(5,8,22,0.85)" stroke={isCenter ? "#00D8FF" : "rgba(0,216,255,0.35)"} strokeWidth={0.3} />
              <circle cx={n.cx} cy={n.cy} r={isCenter ? 1.8 : 1.1} fill={isCenter ? "#00D8FF" : "rgba(0,216,255,0.55)"} />
            </g>
          );
        })}
      </svg>
      {STATIC_NODES.map((n) => (
        <div key={n.id} className="absolute pointer-events-none text-center"
          style={{ left: `${n.cx}%`, top: `${n.cy}%`, transform: n.cy > 50 ? "translate(-50%, 160%)" : "translate(-50%, -260%)", ...MONO, fontSize: "9px", letterSpacing: "0.1em", color: n.id === "decision" ? "#00D8FF" : "#AAB4C0", whiteSpace: "nowrap" }}>
          {n.label.toUpperCase()}
        </div>
      ))}
    </div>
  );
}

/* ─── Main canvas component ─────────────────────────────── */
export function NodeNetworkCanvas({ activeNodeId, scrollProgress }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const cameraRef = useRef<Camera>({ z: -0.2, rotY: -8, rotX: 4 });
  const activeRef = useRef(activeNodeId);
  const progressRef = useRef(scrollProgress);

  useEffect(() => { activeRef.current = activeNodeId; }, [activeNodeId]);
  useEffect(() => { progressRef.current = scrollProgress; }, [scrollProgress]);

  /* lerp camera from scroll progress */
  useEffect(() => {
    const target: Camera = {
      z: -0.2 + scrollProgress * 0.6,
      rotY: -8 + scrollProgress * 16,
      rotX: 4 - scrollProgress * 5,
    };
    const cam = cameraRef.current;
    cam.z += (target.z - cam.z) * 0.08;
    cam.rotY += (target.rotY - cam.rotY) * 0.08;
    cam.rotX += (target.rotX - cam.rotX) * 0.08;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0;

    const resize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * devicePixelRatio;
      canvas.height = h * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };

    const draw = () => {
      if (!w || !h) { rafRef.current = requestAnimationFrame(draw); return; }

      /* lerp camera */
      const p = progressRef.current;
      const cam = cameraRef.current;
      const targetZ   = -0.2 + p * 0.6;
      const targetRotY = -8 + p * 16;
      const targetRotX = 4 - p * 5;
      cam.z    += (targetZ    - cam.z)    * 0.06;
      cam.rotY += (targetRotY - cam.rotY) * 0.06;
      cam.rotX += (targetRotX - cam.rotX) * 0.06;

      ctx.clearRect(0, 0, w, h);

      /* slight auto-rotation for life */
      const t = Date.now() * 0.00015;
      const autoRotY = cam.rotY + Math.sin(t) * 2;
      const autoRotX = cam.rotX + Math.cos(t * 0.7) * 1;
      const liveCam = { z: cam.z, rotY: autoRotY, rotX: autoRotX };

      /* project all nodes */
      const projected = NODES.map((n) => ({
        ...n,
        ...project(n.x, n.y, n.z, liveCam, w, h),
      }));

      const activeId = activeRef.current;

      /* draw edges */
      EDGES.forEach(([fromId, toId]) => {
        const a = projected.find((n) => n.id === fromId)!;
        const b = projected.find((n) => n.id === toId)!;
        const isActive = activeId === fromId || activeId === toId || activeId === "decision";
        const avgDepth = (a.depth + b.depth) / 2;
        const baseOpacity = Math.max(0.05, 0.35 - avgDepth * 0.1);

        ctx.save();
        if (isActive) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = "rgba(0,216,255,0.6)";
          ctx.strokeStyle = `rgba(0,216,255,${baseOpacity * 3.5})`;
          ctx.lineWidth = 0.9;
        } else {
          ctx.strokeStyle = `rgba(0,216,255,${baseOpacity})`;
          ctx.lineWidth = 0.5;
        }
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
        ctx.restore();
      });

      /* draw nodes back-to-front (painter's algorithm) */
      const sorted = [...projected].sort((a, b) => b.depth - a.depth);

      sorted.forEach((n) => {
        const isCenter = n.id === "decision";
        const isActive = n.id === activeId;
        const baseR = (isCenter ? 8 : 5) * n.scale;
        const r = isActive ? baseR * 1.55 : baseR;
        const innerR = r * 0.4;

        ctx.save();
        if (isActive || isCenter) {
          ctx.shadowBlur = isActive ? 22 : 14;
          ctx.shadowColor = "#00D8FF";
        }

        /* outer ring */
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(5,8,22,0.88)";
        ctx.fill();
        ctx.strokeStyle = isActive || isCenter ? "#00D8FF" : "rgba(0,216,255,0.35)";
        ctx.lineWidth = isActive ? 1.2 : 0.6;
        ctx.stroke();

        /* inner dot */
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, innerR, 0, Math.PI * 2);
        ctx.fillStyle = isActive || isCenter ? "#00D8FF" : "rgba(0,216,255,0.6)";
        ctx.fill();
        ctx.restore();

        /* label */
        const labelSize = Math.max(7, 10 * n.scale);
        ctx.save();
        ctx.font = `${labelSize}px 'JetBrains Mono', monospace`;
        ctx.textAlign = "center";
        ctx.fillStyle = isActive || isCenter ? "#00D8FF" : "rgba(170,180,192,0.7)";
        const labelY = n.sy < h / 2 ? n.sy - r - 6 : n.sy + r + labelSize + 4;
        ctx.fillText(n.label.toUpperCase(), n.sx, labelY);
        ctx.restore();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    resize();
    draw();

    const obs = new ResizeObserver(() => {
      resize();
    });
    obs.observe(canvas);

    return () => {
      cancelAnimationFrame(rafRef.current);
      obs.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ display: "block" }}
    />
  );
}
