import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "../components/SectionLabel";
import { NodeNetworkCanvas, NodeNetworkStatic } from "../components/NodeNetworkCanvas";
import { NODES, NODE_COPY } from "../data";

gsap.registerPlugin(ScrollTrigger);

const DISPLAY = { fontFamily: "'Outfit', sans-serif" } as const;
const MONO = { fontFamily: "'JetBrains Mono', monospace" } as const;

const isLowEnd =
  typeof navigator !== "undefined" &&
  (navigator.hardwareConcurrency < 4 ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches);

export function ArchitectureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      /* section entrance */
      gsap.fromTo(
        sectionRef.current.querySelectorAll<HTMLElement>(".arch-header-el"),
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.9, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );

      /* camera progress on scroll */
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 70%",
        end: "bottom 30%",
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });
    });
    return () => ctx.revert();
  }, []);

  const activeNode = activeNodeId ? NODES.find((n) => n.id === activeNodeId) : null;

  return (
    <section ref={sectionRef} id="architecture" className="py-28 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* left: copy */}
          <div>
            <div className="arch-header-el"><SectionLabel>Living Architecture</SectionLabel></div>
            <h2
              className="arch-header-el text-white leading-tight mb-6"
              style={{ ...DISPLAY, fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300 }}
            >
              A Living Architecture<br />For Decisions.
            </h2>
            <p
              className="arch-header-el text-[#AAB4C0] leading-relaxed mb-10"
              style={{ fontSize: "15px" }}
            >
              Every node represents a layer of context. Every connection is an intelligence pathway. Together, they form a system that doesn't just process data — it reasons about it, routes it, and acts on it in real time.
            </p>

            {/* active node microcopy */}
            <div
              className="relative min-h-[6rem] transition-all duration-500"
              style={{
                padding: "20px 24px",
                background: "#0a0f24",
                border: "1px solid rgba(0,216,255,0.12)",
              }}
            >
              {activeNode ? (
                <>
                  <p
                    className="text-[#00D8FF] mb-2"
                    style={{ ...MONO, fontSize: "9px", letterSpacing: "0.35em" }}
                  >
                    {activeNode.label.toUpperCase()} — ACTIVE
                  </p>
                  <p
                    key={activeNode.id}
                    className="text-white leading-relaxed"
                    style={{ ...DISPLAY, fontSize: "15px", fontWeight: 300, animation: "fadeUp 0.4s ease both" }}
                  >
                    {NODE_COPY[activeNode.id]}
                  </p>
                </>
              ) : (
                <p className="text-[#AAB4C0]" style={{ fontSize: "14px" }}>
                  Click a node to explore the network.
                </p>
              )}
            </div>

            {/* node list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-6">
              {NODES.filter((n) => n.id !== "decision").map((n) => (
                <div
                  key={n.id}
                  className="flex items-center gap-3 transition-all duration-300 cursor-pointer"
                  style={{
                    padding: "10px 14px",
                    background: activeNodeId === n.id ? "#0d1530" : "#0a0f24",
                    border: `1px solid ${activeNodeId === n.id ? "rgba(0,216,255,0.35)" : "rgba(0,216,255,0.08)"}`,
                  }}
                  onClick={() => setActiveNodeId(n.id)}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-300"
                    style={{ background: activeNodeId === n.id ? "#00D8FF" : "rgba(0,216,255,0.4)" }}
                  />
                  <span
                    style={{
                      ...MONO,
                      fontSize: "11px",
                      letterSpacing: "0.1em",
                      color: activeNodeId === n.id ? "#fff" : "#AAB4C0",
                      transition: "color 0.3s",
                    }}
                  >
                    {n.label.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* right: 3D canvas */}
          <div className="relative" style={{ height: "520px" }}>
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,216,255,0.05), transparent)" }}
            />
            {isLowEnd ? (
              <NodeNetworkStatic />
            ) : (
              <NodeNetworkCanvas
                activeNodeId={activeNodeId}
                scrollProgress={scrollProgress}
              />
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
