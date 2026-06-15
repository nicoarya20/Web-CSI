import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "../components/SectionLabel";
import { CHALLENGES } from "../data";

gsap.registerPlugin(ScrollTrigger);

const DISPLAY = { fontFamily: "'Outfit', sans-serif" } as const;
const MONO = { fontFamily: "'JetBrains Mono', monospace" } as const;

function KineticLabel({ text }: { text: string }) {
  return (
    <span className="inline-flex flex-wrap">
      {[...text].map((ch, i) => (
        <span key={i} className="kinetic-char" style={{ display: "inline-block" }}>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

function HeadlineWords({ text }: { text: string }) {
  return (
    <span className="inline-flex flex-wrap gap-x-[0.25em]">
      {text.split("\n").map((line, li) => (
        <span key={li} className="w-full">
          {line.split(" ").map((word, wi) => (
            <span key={wi} className="headline-word" style={{ display: "inline-block", overflow: "hidden" }}>
              <span style={{ display: "inline-block" }}>{word}&nbsp;</span>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export function ChallengeSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      /* section headline entrance */
      gsap.fromTo(
        sectionRef.current.querySelectorAll<HTMLElement>(".section-header-el"),
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.9, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );

      /* per-card animations */
      sectionRef.current.querySelectorAll<HTMLElement>(".challenge-card").forEach((card) => {
        /* sector label — character by character */
        gsap.fromTo(
          card.querySelectorAll<HTMLElement>(".kinetic-char"),
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1, y: 0, stagger: 0.025, duration: 0.5, ease: "power2.out",
            scrollTrigger: { trigger: card, start: "top 85%" },
          }
        );

        /* headline words */
        gsap.fromTo(
          card.querySelectorAll<HTMLElement>(".headline-word > span"),
          { autoAlpha: 0, y: "100%" },
          {
            autoAlpha: 1, y: "0%", stagger: 0.07, duration: 0.6, ease: "power2.out",
            scrollTrigger: { trigger: card, start: "top 82%" },
          }
        );

        /* body + tags */
        gsap.fromTo(
          card.querySelectorAll<HTMLElement>(".card-body-el"),
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.7, ease: "power2.out",
            scrollTrigger: { trigger: card, start: "top 80%" },
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="section-header-el">
            <SectionLabel>The Challenge</SectionLabel>
          </div>
          <h2
            className="text-white leading-tight section-header-el"
            style={{ ...DISPLAY, fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 300 }}
          >
            The world is generating more decisions<br className="hidden lg:block" /> than it can handle.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5">
          {CHALLENGES.map((c, i) => (
            <div
              key={i}
              className="challenge-card group p-8 lg:p-10 relative overflow-hidden"
              style={{ background: "#0a0f24", border: "1px solid rgba(0,216,255,0.08)" }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "radial-gradient(circle at 30% 30%, rgba(0,216,255,0.04), transparent 70%)" }} />
              <p className="text-[#00D8FF] mb-6" style={{ ...MONO, fontSize: "10px", letterSpacing: "0.35em" }}>
                <KineticLabel text={c.sector.toUpperCase()} />
              </p>
              <h3 className="text-white mb-4 leading-snug" style={{ ...DISPLAY, fontSize: "clamp(1.1rem, 2vw, 1.4rem)", fontWeight: 400 }}>
                <HeadlineWords text={c.headline} />
              </h3>
              <p className="card-body-el text-[#AAB4C0] leading-relaxed mb-8" style={{ fontSize: "14px" }}>
                {c.body}
              </p>
              <div className="card-body-el flex flex-wrap gap-2">
                {c.tags.map((tag) => (
                  <span key={tag} className="text-[#AAB4C0]"
                    style={{ ...MONO, fontSize: "9px", letterSpacing: "0.15em", border: "1px solid rgba(0,216,255,0.15)", padding: "4px 10px" }}>
                    {tag.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
