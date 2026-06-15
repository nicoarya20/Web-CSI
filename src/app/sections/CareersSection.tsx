import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SectionLabel } from "../components/SectionLabel";
import { CAREERS, APPLICATION_STEPS } from "../data";

gsap.registerPlugin(ScrollTrigger);

const DISPLAY = { fontFamily: "'Outfit', sans-serif" } as const;
const MONO = { fontFamily: "'JetBrains Mono', monospace" } as const;

export function CareersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      gsap.fromTo(
        sectionRef.current.querySelectorAll<HTMLElement>(".careers-header-el"),
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.9, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );

      gsap.fromTo(
        sectionRef.current.querySelectorAll<HTMLElement>(".step-el"),
        { autoAlpha: 0, scale: 0.85 },
        {
          autoAlpha: 1, scale: 1, stagger: 0.09, duration: 0.55, ease: "back.out(1.5)",
          scrollTrigger: { trigger: sectionRef.current.querySelector(".stepper-row"), start: "top 85%" },
        }
      );

      gsap.fromTo(
        sectionRef.current.querySelectorAll<HTMLElement>(".career-row"),
        { autoAlpha: 0, y: 30 },
        {
          autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.65, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current.querySelector(".careers-list"), start: "top 80%" },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="careers" ref={sectionRef} className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <div className="careers-header-el"><SectionLabel>Careers</SectionLabel></div>
          <h2
            className="careers-header-el text-white leading-tight mb-4"
            style={{ ...DISPLAY, fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 300 }}
          >
            Build What Comes Next.
          </h2>
          <p className="careers-header-el text-[#AAB4C0]" style={{ fontSize: "16px" }}>
            We are a small team working on a large problem. Every person here shapes the direction of what we build.
          </p>
        </div>

        {/* stepper */}
        <div className="mb-16 overflow-x-auto stepper-row">
          <div className="flex items-center gap-0 min-w-max">
            {APPLICATION_STEPS.map((step, i) => (
              <div key={step} className="step-el flex items-center">
                <div className="flex flex-col items-center gap-2">
                  <div
                    className="flex items-center justify-center text-white"
                    style={{
                      width: 32,
                      height: 32,
                      border: "1px solid rgba(0,216,255,0.35)",
                      background: "rgba(0,216,255,0.05)",
                      ...MONO,
                      fontSize: "11px",
                    }}
                  >
                    {i + 1}
                  </div>
                  <span className="text-[#AAB4C0] whitespace-nowrap" style={{ ...MONO, fontSize: "9px", letterSpacing: "0.15em" }}>
                    {step.toUpperCase()}
                  </span>
                </div>
                {i < APPLICATION_STEPS.length - 1 && (
                  <div className="mb-5" style={{ width: 40, height: 1, background: "rgba(0,216,255,0.2)" }} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* accordion */}
        <div className="flex flex-col gap-0.5 careers-list">
          {CAREERS.map((c, i) => (
            <div key={i} className="career-row" style={{ background: "#0a0f24", border: "1px solid rgba(0,216,255,0.08)" }}>
              <button
                className="w-full flex items-center justify-between text-left p-6 group hover:bg-[#0d1228] transition-colors"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
              >
                <div>
                  <p className="text-white mb-1" style={{ ...DISPLAY, fontSize: "18px", fontWeight: 400 }}>
                    {c.role}
                  </p>
                  <p className="text-[#AAB4C0]" style={{ fontSize: "13px" }}>{c.overview}</p>
                </div>
                <ChevronDown
                  size={18}
                  className="text-[#00D8FF] shrink-0 ml-4 transition-transform duration-300"
                  style={{ transform: openIdx === i ? "rotate(180deg)" : "rotate(0deg)" }}
                />
              </button>

              <AnimatePresence initial={false}>
                {openIdx === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                    style={{ overflow: "hidden" }}
                  >
                    <div className="px-6 pb-8 border-t border-[#00D8FF]/10">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                        <div>
                          <p className="text-[#00D8FF] mb-4" style={{ ...MONO, fontSize: "10px", letterSpacing: "0.3em" }}>
                            RESPONSIBILITIES
                          </p>
                          <ul className="flex flex-col gap-2.5">
                            {c.responsibilities.map((r) => (
                              <li key={r} className="flex gap-3 text-[#AAB4C0]" style={{ fontSize: "14px" }}>
                                <span className="text-[#00D8FF] mt-0.5 shrink-0">—</span>
                                {r}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-[#00D8FF] mb-4" style={{ ...MONO, fontSize: "10px", letterSpacing: "0.3em" }}>
                            REQUIREMENTS
                          </p>
                          <ul className="flex flex-col gap-2.5">
                            {c.requirements.map((r) => (
                              <li key={r} className="flex gap-3 text-[#AAB4C0]" style={{ fontSize: "14px" }}>
                                <span className="text-[#00D8FF] mt-0.5 shrink-0">—</span>
                                {r}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="mt-8">
                        <a
                          href="mailto:careers@cogniti.ai"
                          className="inline-block px-6 py-2.5 text-[#00D8FF] hover:bg-[#00D8FF]/10 transition-colors"
                          style={{ border: "1px solid rgba(0,216,255,0.5)", fontSize: "13px", letterSpacing: "0.08em", ...DISPLAY }}
                        >
                          Apply for this Role
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
