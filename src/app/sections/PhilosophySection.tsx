import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "../components/SectionLabel";
import { PHILOSOPHY } from "../data";

gsap.registerPlugin(ScrollTrigger);

const DISPLAY = { fontFamily: "'Outfit', sans-serif" } as const;
const MONO = { fontFamily: "'JetBrains Mono', monospace" } as const;

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const validRows = rowsRef.current.filter(Boolean);

      gsap.set(headerRef.current, { opacity: 0, y: 20 });
      gsap.set(validRows, { opacity: 0, x: -16 });
      gsap.set(ctaRef.current, { opacity: 0, y: 18 });

      gsap.to(headerRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.to(validRows, {
        opacity: 1,
        x: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        delay: 0.18,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });

      gsap.to(ctaRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.65,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 90%",
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      style={{ background: "#050816", position: "relative", overflow: "hidden" }}
      className="py-28 px-6"
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "42%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 720,
          height: 480,
          background:
            "radial-gradient(ellipse at center, rgba(0,216,255,0.042) 0%, transparent 68%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 860, margin: "0 auto", position: "relative" }}>
        {/* Header */}
        <div ref={headerRef} style={{ marginBottom: 52 }}>
          <SectionLabel>Philosophy</SectionLabel>
          <p
            style={{
              ...DISPLAY,
              color: "#AAB4C0",
              fontSize: "clamp(0.9rem, 1.7vw, 1rem)",
              fontWeight: 300,
              margin: "10px 0 0 0",
              lineHeight: 1.6,
            }}
          >
            What drives everything we build.
          </p>
        </div>

        {/* Principles list */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {PHILOSOPHY.map((stmt, i) => (
            <PhilosophyRow
              key={i}
              index={i}
              statement={stmt}
              setRef={(el) => { rowsRef.current[i] = el; }}
            />
          ))}
        </div>

        {/* CTA */}
        <div
          ref={ctaRef}
          style={{
            marginTop: 64,
            paddingTop: 40,
            borderTop: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <h2
            style={{
              ...DISPLAY,
              color: "#ffffff",
              fontSize: "clamp(1.25rem, 2.6vw, 1.8rem)",
              fontWeight: 300,
              margin: 0,
              lineHeight: 1.3,
            }}
          >
            Ready to build what comes next?
          </h2>
          <CtaLink />
        </div>
      </div>
    </section>
  );
}

function PhilosophyRow({
  index,
  statement,
  setRef,
}: {
  index: number;
  statement: string;
  setRef: (el: HTMLDivElement | null) => void;
}) {
  const glowRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  const onEnter = () => {
    gsap.to(glowRef.current, { opacity: 1, duration: 0.28, ease: "power2.out" });
    gsap.to(textRef.current, { color: "rgba(255,255,255,0.97)", duration: 0.22 });
    gsap.to(numRef.current, { opacity: 0.9, duration: 0.22 });
  };

  const onLeave = () => {
    gsap.to(glowRef.current, { opacity: 0, duration: 0.32, ease: "power2.in" });
    gsap.to(textRef.current, { color: "rgba(255,255,255,0.68)", duration: 0.28 });
    gsap.to(numRef.current, { opacity: 0.45, duration: 0.28 });
  };

  return (
    <div
      ref={setRef}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "baseline",
        gap: 32,
        padding: "21px 10px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        cursor: "default",
      }}
    >
      {/* Hover wash + left accent bar */}
      <div
        ref={glowRef}
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0,
          background:
            "linear-gradient(90deg, rgba(0,216,255,0.045) 0%, transparent 60%)",
          pointerEvents: "none",
          borderLeft: "2px solid rgba(0,216,255,0.38)",
        }}
      />

      {/* Index */}
      <span
        ref={numRef}
        style={{
          ...MONO,
          fontSize: 10,
          letterSpacing: "0.12em",
          color: "#00D8FF",
          opacity: 0.45,
          flexShrink: 0,
          minWidth: 22,
          userSelect: "none",
          lineHeight: 1,
          paddingTop: 2,
        }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Statement */}
      <p
        ref={textRef}
        style={{
          ...DISPLAY,
          margin: 0,
          color: "rgba(255,255,255,0.68)",
          fontSize: "clamp(1rem, 2vw, 1.26rem)",
          fontWeight: 300,
          lineHeight: 1.6,
        }}
      >
        {statement}
      </p>
    </div>
  );
}

function CtaLink() {
  const ref = useRef<HTMLAnchorElement>(null);

  const onEnter = () => gsap.to(ref.current, { gap: "14px", duration: 0.28, ease: "power2.out" });
  const onLeave = () => gsap.to(ref.current, { gap: "8px", duration: 0.28, ease: "power2.in" });

  return (
    <a
      ref={ref}
      href="#contact"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{
        ...DISPLAY,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        color: "#00D8FF",
        fontSize: 14,
        textDecoration: "none",
        letterSpacing: "0.01em",
        flexShrink: 0,
      }}
    >
      Start the Conversation <ArrowRight size={15} />
    </a>
  );
}
