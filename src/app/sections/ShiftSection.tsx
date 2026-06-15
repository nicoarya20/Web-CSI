import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "../components/SectionLabel";
import { SHIFT_WORDS } from "../data";

gsap.registerPlugin(ScrollTrigger);

const DISPLAY = { fontFamily: "'Outfit', sans-serif" } as const;
const MONO = { fontFamily: "'JetBrains Mono', monospace" } as const;

const VH_PER_STEP = 50;

const WORD_META = [
  { description: "Raw signals from every channel — structured, unstructured, and everything in between." },
  { description: "Meaning emerges when data is placed within time, place, and relationship." },
  { description: "The synthesis layer — patterns become understanding, noise becomes signal." },
  { description: "Clarity at the precise moment when it matters most. No ambiguity, no delay." },
  { description: "Measurable outcomes. Traceable back to their source. Accountable by design." },
];

export function ShiftSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const prevIdxRef = useRef(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: stickyRef.current,
        pinSpacing: false,
        onUpdate: (self) => {
          const newIdx = Math.min(
            SHIFT_WORDS.length - 1,
            Math.floor(self.progress * SHIFT_WORDS.length)
          );
          if (newIdx !== prevIdxRef.current) {
            prevIdxRef.current = newIdx;
            setIdx(newIdx);
          }
        },
      });
    });
    return () => ctx.revert();
  }, []);

  const isLast = idx === SHIFT_WORDS.length - 1;

  return (
    <div ref={containerRef} style={{ height: `${SHIFT_WORDS.length * VH_PER_STEP}vh` }}>
      <div
        ref={stickyRef}
        className="h-screen flex flex-col items-center justify-center bg-[#050816] relative overflow-hidden"
      >
        {/* Ambient glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 50% 54%, rgba(0,216,255,0.055) 0%, transparent 70%)",
          }}
        />

        {/* Left progress bar — desktop only */}
        <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-3">
          <div
            style={{
              width: 1,
              height: 72,
              background: "rgba(0,216,255,0.1)",
              borderRadius: 1,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: `${((idx + 1) / SHIFT_WORDS.length) * 100}%`,
                background: "linear-gradient(to bottom, #00D8FF, rgba(0,216,255,0.4))",
                borderRadius: 1,
                transition: "height 0.45s cubic-bezier(0.4,0,0.2,1)",
              }}
            />
          </div>
          <span
            style={{
              ...MONO,
              fontSize: "8px",
              letterSpacing: "0.18em",
              color: "rgba(0,216,255,0.45)",
              textAlign: "center",
              lineHeight: 1.8,
            }}
          >
            {String(idx + 1).padStart(2, "0")}
            <br />
            <span style={{ color: "rgba(0,216,255,0.2)" }}>—</span>
            <br />
            {String(SHIFT_WORDS.length).padStart(2, "0")}
          </span>
        </div>

        {/* Section label */}
        <SectionLabel>The Shift</SectionLabel>

        <div className="text-center px-6 max-w-2xl mx-auto">
          {/* Big word — CSS transitions (no GSAP tweens in update loop) */}
          <div className="relative mb-3" style={{ minHeight: "clamp(3.8rem, 13vw, 9.5rem)" }}>
            {SHIFT_WORDS.map((word, i) => (
              <p
                key={word}
                className="absolute inset-0 flex items-center justify-center text-[#00D8FF]"
                style={{
                  ...DISPLAY,
                  fontSize: "clamp(2.8rem, 11vw, 8.5rem)",
                  fontWeight: 200,
                  letterSpacing: "-0.02em",
                  textShadow:
                    "0 0 48px rgba(0,216,255,0.28), 0 0 12px rgba(0,216,255,0.12)",
                  /* transition drives the animation — no competing GSAP tweens */
                  opacity: i === idx ? 1 : 0,
                  transform: i === idx ? "scale(1)" : "scale(0.94)",
                  filter: i === idx ? "blur(0px)" : "blur(8px)",
                  transition: "opacity 0.5s ease, transform 0.5s ease, filter 0.5s ease",
                  pointerEvents: i === idx ? "auto" : "none",
                  willChange: "opacity, transform, filter",
                }}
              >
                {word}
              </p>
            ))}
          </div>

          {/* Per-word description */}
          <div className="relative mb-8" style={{ minHeight: "4rem" }}>
            {WORD_META.map((meta, i) => (
              <p
                key={i}
                className="absolute inset-x-0 text-center mx-auto"
                style={{
                  ...DISPLAY,
                  maxWidth: "28rem",
                  fontSize: "clamp(0.82rem, 1.5vw, 0.97rem)",
                  fontWeight: 300,
                  color: "rgba(170,180,192,0.6)",
                  lineHeight: 1.65,
                  letterSpacing: "0.01em",
                  opacity: i === idx ? 1 : 0,
                  transform: i === idx ? "translateY(0px)" : "translateY(5px)",
                  transition: "opacity 0.45s ease 0.1s, transform 0.45s ease 0.1s",
                  pointerEvents: i === idx ? "auto" : "none",
                }}
              >
                {meta.description}
              </p>
            ))}
          </div>

          <h3
            className="text-white mb-2"
            style={{
              ...DISPLAY,
              fontSize: "clamp(0.95rem, 2.2vw, 1.45rem)",
              fontWeight: 300,
            }}
          >
            From Information To Action.
          </h3>
          <p
            className="text-[#AAB4C0] mx-auto"
            style={{ fontSize: "14px", lineHeight: 1.65, maxWidth: "28rem" }}
          >
            Every step in the chain is a design decision.
            <br />
            We design the entire chain.
          </p>
        </div>

        {/* Chain breadcrumb */}
        <div className="mt-10 flex items-center gap-2.5 flex-wrap justify-center px-4">
          {SHIFT_WORDS.map((w, i) => (
            <div key={w} className="flex items-center gap-2.5">
              <div className="flex flex-col items-center gap-1">
                <span
                  style={{
                    ...MONO,
                    fontSize: "7.5px",
                    letterSpacing: "0.2em",
                    color:
                      i === idx
                        ? "#00D8FF"
                        : i < idx
                        ? "rgba(0,216,255,0.42)"
                        : "rgba(170,180,192,0.18)",
                    transition: "color 0.45s ease",
                  }}
                >
                  {w.toUpperCase()}
                </span>
                {/* Active underline */}
                <div
                  style={{
                    height: 1,
                    width: i === idx ? "100%" : 0,
                    background: "#00D8FF",
                    transition: "width 0.4s ease",
                    borderRadius: 1,
                  }}
                />
              </div>
              {i < SHIFT_WORDS.length - 1 && (
                <ArrowRight
                  size={9}
                  color={i < idx ? "rgba(0,216,255,0.35)" : "rgba(0,216,255,0.1)"}
                  style={{ flexShrink: 0, transition: "color 0.45s ease" }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Scroll cue — fades on last step */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          style={{
            opacity: isLast ? 0 : 0.45,
            transition: "opacity 0.6s ease",
            pointerEvents: "none",
          }}
          aria-hidden="true"
        >
          <div
            style={{
              width: 1,
              height: 28,
              background: "linear-gradient(to bottom, transparent, #00D8FF)",
              borderRadius: 1,
              animation: "shiftScrollDrop 1.8s ease-in-out infinite",
            }}
          />
          <span
            style={{
              ...MONO,
              fontSize: "7px",
              letterSpacing: "0.22em",
              color: "rgba(0,216,255,0.6)",
            }}
          >
            SCROLL
          </span>
        </div>
      </div>

      <style>{`
        @keyframes shiftScrollDrop {
          0%   { transform: scaleY(0.5) translateY(-6px); opacity: 0.3; }
          50%  { transform: scaleY(1)   translateY(0);    opacity: 0.9; }
          100% { transform: scaleY(0.5) translateY(-6px); opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}
