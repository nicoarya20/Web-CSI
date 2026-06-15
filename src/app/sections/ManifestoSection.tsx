import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "../components/SectionLabel";
import { MANIFESTO } from "../data";

gsap.registerPlugin(ScrollTrigger);

const DISPLAY = { fontFamily: "'Outfit', sans-serif" } as const;
const MONO = { fontFamily: "'JetBrains Mono', monospace" } as const;
const AUTO_MS = 3800;

/* ─── Background particle canvas ────────────────────────── */
function ManifestoCanvas({ step }: { step: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stepRef = useRef(step);
  useEffect(() => { stepRef.current = step; }, [step]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    const nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    let w = 0, h = 0;

    const resize = () => {
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      canvas.width = w; canvas.height = h;
      nodes.length = 0;
      for (let i = 0; i < 12; i++) {
        nodes.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const s = stepRef.current;
      const maxNodes = Math.round(2 + (s / 9) * 10);
      const maxEdgeDist = 80 + s * 20;
      const alpha = 0.06 + (s / 9) * 0.14;

      for (let i = 0; i < Math.min(maxNodes, nodes.length); i++) {
        const n = nodes[i];
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,216,255,${alpha * 1.5})`;
        ctx.fill();
        for (let j = i + 1; j < Math.min(maxNodes, nodes.length); j++) {
          const m = nodes[j];
          const dx = m.x - n.x, dy = m.y - n.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < maxEdgeDist) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(0,216,255,${(1 - d / maxEdgeDist) * alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    const obs = new ResizeObserver(resize);
    obs.observe(canvas);
    return () => { cancelAnimationFrame(raf); obs.disconnect(); };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

/* ─── Section ────────────────────────────────────────────── */
export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  const goTo = useCallback((i: number) => {
    setIdx(i);
    setPlaying(false);
  }, []);

  // Auto-advance
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setIdx((prev) => {
        if (prev >= MANIFESTO.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, AUTO_MS);
    return () => clearInterval(timer);
  }, [playing]);

  // Keyboard: ← → to navigate
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") { setPlaying(false); setIdx((p) => Math.min(p + 1, MANIFESTO.length - 1)); }
      if (e.key === "ArrowLeft")  { setPlaying(false); setIdx((p) => Math.max(p - 1, 0)); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Entrance animation (once)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mfst-el",
        { autoAlpha: 0, y: 22 },
        {
          autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.85, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const atStart = idx === 0;
  const atEnd   = idx === MANIFESTO.length - 1;

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className="relative flex items-center justify-center bg-[#050816] overflow-hidden py-28"
      style={{ minHeight: "88vh" }}
    >
      <ManifestoCanvas step={idx} />

      {/* Counter */}
      <div
        className="mfst-el absolute top-8 right-8 z-10 tabular-nums"
        style={{ ...MONO, fontSize: "10px", letterSpacing: "0.25em", color: "rgba(0,216,255,0.4)" }}
      >
        {String(idx + 1).padStart(2, "0")} / {String(MANIFESTO.length).padStart(2, "0")}
      </div>

      {/* Keyboard hint */}
      <div
        className="mfst-el absolute bottom-8 right-8 z-10 hidden md:flex items-center gap-2"
        style={{ ...MONO, fontSize: "9px", letterSpacing: "0.2em", color: "rgba(0,216,255,0.25)" }}
      >
        <span style={{ border: "1px solid rgba(0,216,255,0.2)", padding: "2px 6px", borderRadius: 2 }}>←</span>
        <span style={{ border: "1px solid rgba(0,216,255,0.2)", padding: "2px 6px", borderRadius: 2 }}>→</span>
        <span>NAVIGATE</span>
      </div>

      <div className="relative z-10 w-full flex flex-col items-center gap-10 px-6">
        {/* Label */}
        <div className="mfst-el">
          <SectionLabel>Manifesto</SectionLabel>
        </div>

        {/* Statement display */}
        <div
          className="mfst-el relative w-full max-w-3xl mx-auto flex items-center justify-center"
          style={{ minHeight: "clamp(7rem, 18vw, 13rem)" }}
        >
          {MANIFESTO.map((stmt, i) => (
            <p
              key={i}
              className="absolute inset-x-0 text-center text-white leading-snug select-none"
              style={{
                ...DISPLAY,
                fontSize: "clamp(1.5rem, 3.8vw, 2.8rem)",
                fontWeight: 300,
                letterSpacing: "-0.01em",
                opacity: i === idx ? 1 : 0,
                transform: `translateY(${i === idx ? 0 : i < idx ? -20 : 20}px)`,
                transition: "opacity 0.5s ease, transform 0.5s ease",
                pointerEvents: "none",
              }}
            >
              {stmt}
            </p>
          ))}
        </div>

        {/* Auto-play progress bar */}
        <div className="w-full max-w-xs" style={{ height: 1, background: "rgba(0,216,255,0.08)", borderRadius: 1, overflow: "hidden" }}>
          {playing && (
            <div
              key={`${idx}-${playing}`}
              style={{
                height: "100%",
                background: "#00D8FF",
                borderRadius: 1,
                animation: `mfstProgress ${AUTO_MS}ms linear forwards`,
              }}
            />
          )}
        </div>

        {/* Dot indicators */}
        <div className="mfst-el flex items-center gap-1.5">
          {MANIFESTO.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Statement ${i + 1}`}
              style={{
                width: i === idx ? 22 : 5,
                height: 2,
                background: i === idx
                  ? "#00D8FF"
                  : i < idx
                  ? "rgba(0,216,255,0.4)"
                  : "rgba(0,216,255,0.15)",
                border: "none",
                borderRadius: 1,
                cursor: "pointer",
                padding: 0,
                transition: "all 0.4s ease",
              }}
            />
          ))}
        </div>

        {/* Controls: Prev · Play/Pause · Next */}
        <div className="mfst-el flex items-center gap-6">
          <button
            onClick={() => { setPlaying(false); setIdx((p) => Math.max(p - 1, 0)); }}
            disabled={atStart}
            style={{
              ...MONO,
              fontSize: "9px",
              letterSpacing: "0.2em",
              color: atStart ? "rgba(0,216,255,0.18)" : "rgba(0,216,255,0.55)",
              background: "none",
              border: "none",
              cursor: atStart ? "default" : "pointer",
              transition: "color 0.3s",
              padding: "6px 0",
            }}
          >
            ← PREV
          </button>

          <button
            onClick={() => {
              if (atEnd && !playing) { setIdx(0); setPlaying(true); }
              else setPlaying((p) => !p);
            }}
            style={{
              ...MONO,
              fontSize: "9px",
              letterSpacing: "0.2em",
              color: "rgba(0,216,255,0.45)",
              background: "none",
              border: "none",
              cursor: "pointer",
              transition: "color 0.3s",
              padding: "6px 0",
              minWidth: "4.5rem",
              textAlign: "center",
            }}
          >
            {playing ? "PAUSE" : atEnd ? "REPLAY" : "PLAY"}
          </button>

          <button
            onClick={() => { setPlaying(false); setIdx((p) => Math.min(p + 1, MANIFESTO.length - 1)); }}
            disabled={atEnd}
            style={{
              ...MONO,
              fontSize: "9px",
              letterSpacing: "0.2em",
              color: atEnd ? "rgba(0,216,255,0.18)" : "rgba(0,216,255,0.55)",
              background: "none",
              border: "none",
              cursor: atEnd ? "default" : "pointer",
              transition: "color 0.3s",
              padding: "6px 0",
            }}
          >
            NEXT →
          </button>
        </div>
      </div>

      <style>{`
        @keyframes mfstProgress {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </section>
  );
}
