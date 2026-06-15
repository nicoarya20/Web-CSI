import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ParticleCanvas, type ParticleConfig } from "../components/ParticleCanvas";

gsap.registerPlugin(ScrollTrigger);

const DISPLAY = { fontFamily: "'Outfit', sans-serif" } as const;
const MONO = { fontFamily: "'JetBrains Mono', monospace" } as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const canvasConfig = useRef<ParticleConfig>({ connectRadius: 120, connectOpacityScale: 0.1 });
  const videoInRef = useRef<HTMLVideoElement>(null);
  const videoOutRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState<"in" | "out">("in");

  // Start "in" video on mount
  useEffect(() => {
    videoInRef.current?.play().catch(() => {});
  }, []);

  // in.mp4 ends → play out.mp4
  const handleInEnded = useCallback(() => {
    const v = videoOutRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
    setActive("out");
  }, []);

  // out.mp4 ends → loop back to in.mp4
  const handleOutEnded = useCallback(() => {
    const v = videoInRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
    setActive("in");
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* entrance: elements pre-hidden via CSS, GSAP animates to visible */
      if (contentRef.current) {
        const els = contentRef.current.querySelectorAll<HTMLElement>("[data-hero-el]");
        gsap.to(els, {
          autoAlpha: 1,
          y: 0,
          stagger: 0.14,
          duration: 1.1,
          ease: "power3.out",
          delay: 0.2,
        });
      }

      /* scroll: hero dissolves + particles densify */
      if (sectionRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "60% top",
          scrub: true,
          onUpdate: (self) => {
            if (contentRef.current) {
              contentRef.current.style.opacity = String(1 - self.progress * 1.2);
            }
            canvasConfig.current.connectRadius = 120 + self.progress * 100;
            canvasConfig.current.connectOpacityScale = 0.1 + self.progress * 0.22;
          },
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* ── Layer 1: Video background (in → out → in loop) ── */}
      <video
        ref={videoInRef}
        muted
        playsInline
        onEnded={handleInEnded}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center center",
          opacity: active === "in" ? 0.48 : 0,
          transition: "opacity 0.5s ease",
          pointerEvents: "none",
        }}
      >
        <source src="/assets/Jenna in.mp4" type="video/mp4" />
      </video>

      <video
        ref={videoOutRef}
        muted
        playsInline
        onEnded={handleOutEnded}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center center",
          opacity: active === "out" ? 0.48 : 0,
          transition: "opacity 0.5s ease",
          pointerEvents: "none",
        }}
      >
        <source src="/assets/Jenna out.mp4" type="video/mp4" />
      </video>

      {/* ── Layer 2: Dark overlay — top/bottom darker, center breathable ── */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,8,22,0.75) 0%, rgba(5,8,22,0.35) 30%, rgba(5,8,22,0.3) 60%, rgba(5,8,22,0.82) 100%)",
        }}
      />

      {/* ── Layer 3: Radial vignette ── */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 65% at 50% 50%, transparent 30%, rgba(5,8,22,0.55) 100%)",
        }}
      />

      {/* ── Layer 4: Particle canvas (existing scroll-reactive network) ── */}
      <ParticleCanvas configRef={canvasConfig} />

      {/* ── Layer 5: Existing radial cyan glow ── */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_60%,rgba(0,216,255,0.04)_0%,transparent_70%)] pointer-events-none" />

      {/* ── Content ── */}
      <div ref={contentRef} className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
        <p
          data-hero-el
          className="text-[#00D8FF] uppercase mb-8"
          style={{ ...MONO, fontSize: "11px", letterSpacing: "0.45em", opacity: 0, visibility: "hidden", transform: "translateY(36px)" }}
        >
          COGNITI
        </p>
        <h1
          data-hero-el
          className="text-white leading-[1.02] tracking-tight mb-6"
          style={{
            ...DISPLAY,
            fontSize: "clamp(2.8rem, 8vw, 6.5rem)",
            fontWeight: 300,
            opacity: 0,
            visibility: "hidden",
            transform: "translateY(36px)",
            textShadow: "0 2px 32px rgba(0,0,0,0.6)",
          }}
        >
          Building Systems<br />That Think.
        </h1>
        <p
          data-hero-el
          className="text-[#AAB4C0] max-w-2xl mx-auto mb-12 leading-relaxed"
          style={{
            fontSize: "clamp(1rem, 2vw, 1.2rem)",
            fontWeight: 300,
            opacity: 0,
            visibility: "hidden",
            transform: "translateY(36px)",
            textShadow: "0 1px 12px rgba(0,0,0,0.5)",
          }}
        >
          We design and deploy intelligence infrastructure for governments, enterprises, and communities navigating decisions at scale.
        </p>
        <div
          data-hero-el
          className="flex flex-col sm:flex-row gap-4 justify-center"
          style={{ opacity: 0, visibility: "hidden", transform: "translateY(36px)" }}
        >
          <a
            href="#contact"
            className="px-8 py-3.5 font-medium hover:opacity-90 transition-opacity"
            style={{ background: "#00D8FF", color: "#050816", fontSize: "14px", letterSpacing: "0.05em", ...DISPLAY }}
          >
            Request a Meeting
          </a>
          <a
            href="#philosophy"
            className="px-8 py-3.5 text-white hover:border-white/40 transition-colors"
            style={{ border: "1px solid rgba(255,255,255,0.2)", fontSize: "14px", letterSpacing: "0.05em" }}
          >
            Explore Our Philosophy
          </a>
        </div>
      </div>
    </section>
  );
}
