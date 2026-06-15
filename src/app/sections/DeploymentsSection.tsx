import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "../components/SectionLabel";
import { DEPLOYMENTS } from "../data";

gsap.registerPlugin(ScrollTrigger);

const DISPLAY = { fontFamily: "'Outfit', sans-serif" } as const;
const MONO = { fontFamily: "'JetBrains Mono', monospace" } as const;

export function DeploymentsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      gsap.fromTo(
        sectionRef.current.querySelectorAll<HTMLElement>(".deploy-header-el"),
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.9, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );

      gsap.fromTo(
        sectionRef.current.querySelectorAll<HTMLElement>(".deploy-card"),
        { autoAlpha: 0, y: 56 },
        {
          autoAlpha: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 72%" },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="deploy-header-el"><SectionLabel>Selected Deployments</SectionLabel></div>
          <h2
            className="deploy-header-el text-white leading-tight"
            style={{ ...DISPLAY, fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300 }}
          >
            Intelligence deployed where it matters.
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0.5">
          {DEPLOYMENTS.map((d, i) => (
            <div
              key={i}
              className="deploy-card group p-8 relative overflow-hidden cursor-default"
              style={{
                background: hovered === i ? "#0d1530" : "#0a0f24",
                border: `1px solid ${hovered === i ? "rgba(0,216,255,0.3)" : "rgba(0,216,255,0.08)"}`,
                transform: hovered === i ? "scale(1.015)" : "scale(1)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="flex items-start justify-between mb-5">
                <p className="text-[#00D8FF]" style={{ ...MONO, fontSize: "10px", letterSpacing: "0.3em" }}>
                  {d.category.toUpperCase()}
                </p>
                <span
                  style={{ ...MONO, fontSize: "9px", letterSpacing: "0.15em", color: "#AAB4C0", border: "1px solid rgba(170,180,192,0.2)", padding: "3px 8px" }}
                >
                  {d.region.toUpperCase()}
                </span>
              </div>
              <p className="text-[#AAB4C0] leading-relaxed" style={{ fontSize: "14px" }}>
                {d.copy}
              </p>
              {/* subtle hover glow */}
              <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                style={{
                  background: "radial-gradient(circle at 50% 0%, rgba(0,216,255,0.04), transparent 60%)",
                  opacity: hovered === i ? 1 : 0,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
