import { useEffect, useRef } from "react";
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
            /* densify connections as hero dissolves into network */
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
      <ParticleCanvas configRef={canvasConfig} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_60%,rgba(0,216,255,0.04)_0%,transparent_70%)]" />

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
          style={{ ...DISPLAY, fontSize: "clamp(2.8rem, 8vw, 6.5rem)", fontWeight: 300, opacity: 0, visibility: "hidden", transform: "translateY(36px)" }}
        >
          Building Systems<br />That Think.
        </h1>
        <p
          data-hero-el
          className="text-[#AAB4C0] max-w-2xl mx-auto mb-12 leading-relaxed"
          style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)", fontWeight: 300, opacity: 0, visibility: "hidden", transform: "translateY(36px)" }}
        >
          We design and deploy intelligence infrastructure for governments, enterprises, and communities navigating decisions at scale.
        </p>
        <div data-hero-el className="flex flex-col sm:flex-row gap-4 justify-center" style={{ opacity: 0, visibility: "hidden", transform: "translateY(36px)" }}>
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

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 pointer-events-none">
        <span style={{ ...MONO, fontSize: "9px", letterSpacing: "0.35em", color: "rgba(170,180,192,0.5)" }}>
          SCROLL
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-[#00D8FF]/40 to-transparent" />
      </div>
    </section>
  );
}
