import { useState, useEffect, useRef } from "react";
import { Menu, X, ArrowRight, ChevronDown, Send } from "lucide-react";

/* ─── Typography helpers ──────────────────────────────── */
const DISPLAY = { fontFamily: "'Outfit', sans-serif" } as const;
const MONO = { fontFamily: "'JetBrains Mono', monospace" } as const;
const BODY = { fontFamily: "'Inter', sans-serif" } as const;

/* ─── Data ────────────────────────────────────────────── */
const MANIFESTO = [
  "Intelligence is not what you know.",
  "It is what you decide.",
  "We build systems that understand context,",
  "not systems that process commands.",
  "Every decision carries consequence.",
  "Every consequence deserves a system.",
  "We exist at the threshold of information and action.",
  "The question is never what the data says.",
  "The question is always: what happens next?",
  "This is what we build.",
];

const PHILOSOPHY = [
  "Intelligence should serve decision, not decorate it.",
  "Every deployment is a commitment to the people it serves.",
  "Simplicity at the surface. Depth at the core.",
  "We move at the speed of trust, not hype.",
  "The best systems are invisible until they are needed.",
  "Technology without ethics is power without purpose.",
  "We build for the decisions that matter most.",
];

const SHIFT_WORDS = ["Information", "Context", "Intelligence", "Decision", "Action"];

const CHALLENGES = [
  {
    sector: "Government",
    headline: "Decisions at scale require intelligence at scale.",
    body: "Public institutions manage millions of citizens, assets, and outcomes simultaneously. We build the cognitive layer that turns overwhelming complexity into clear, accountable decisions.",
    tags: ["Policy Intelligence", "Civic Operations", "Public Services"],
  },
  {
    sector: "Enterprise",
    headline: "Operations demand clarity, not more dashboards.",
    body: "Enterprises drown in data and starve for insight. We architect decision systems that synthesize across departments, surfaces, and signals — so leaders act, not just analyze.",
    tags: ["Operations Intelligence", "Strategic Decisions", "Enterprise AI"],
  },
  {
    sector: "Communities",
    headline: "Local needs require local intelligence.",
    body: "Communities deserve systems that understand their unique context, culture, and constraints. We build adaptive intelligence that serves people where they are.",
    tags: ["Community Intelligence", "Local Governance", "Social Systems"],
  },
];

const DEPLOYMENTS = [
  {
    category: "Public Services",
    copy: "Citizen intelligence platform serving 2.3M residents across public service touchpoints — from permit requests to emergency response coordination.",
    region: "Southeast Asia",
  },
  {
    category: "Infrastructure",
    copy: "Smart grid decision system optimizing energy distribution across a national power network spanning 847 substations in real time.",
    region: "Middle East",
  },
  {
    category: "Logistics",
    copy: "Supply chain intelligence layer reducing routing inefficiency by 34% across a 12-country distribution network.",
    region: "Europe",
  },
  {
    category: "Hospitality",
    copy: "Guest experience intelligence deployed across 140 properties — predicting, personalizing, and responding before requests are made.",
    region: "Global",
  },
  {
    category: "Communities",
    copy: "Urban decision network supporting city council deliberations with context synthesis, impact modeling, and scenario planning.",
    region: "North America",
  },
];

const CAREERS = [
  {
    role: "Innovation & Growth Manager",
    overview: "Drive strategic growth through market intelligence and partnership development across new verticals.",
    responsibilities: [
      "Identify and pursue strategic partnership opportunities",
      "Lead market expansion initiatives across new sectors",
      "Develop intelligence-driven growth frameworks",
    ],
    requirements: [
      "5+ years in growth or business development",
      "Experience in enterprise tech or AI sectors",
      "Proven track record building partnerships at scale",
    ],
  },
  {
    role: "Technical Lead",
    overview: "Architect and lead the development of core intelligence systems that power decisions at scale.",
    responsibilities: [
      "Lead technical architecture decisions for AI systems",
      "Guide a team of engineers across backend and AI layers",
      "Define and enforce engineering standards and practices",
    ],
    requirements: [
      "8+ years software engineering experience",
      "Deep expertise in distributed systems or ML pipelines",
      "Demonstrated experience leading engineering teams",
    ],
  },
  {
    role: "Product Builder",
    overview: "Shape products that translate machine intelligence into human-centered outcomes.",
    responsibilities: [
      "Define product vision and roadmap across client deployments",
      "Bridge technical capability with user and stakeholder needs",
      "Lead product discovery and validation processes",
    ],
    requirements: [
      "5+ years product management in tech",
      "Background in AI or data-driven products",
      "Strong systems thinking and communication skills",
    ],
  },
  {
    role: "Full Stack Engineer",
    overview: "Build the systems that power decisions at scale — from data pipelines to interfaces people trust.",
    responsibilities: [
      "Develop and maintain scalable backend services",
      "Build responsive, accessible client-facing interfaces",
      "Contribute to AI integration and data pipeline architecture",
    ],
    requirements: [
      "3+ years full stack development experience",
      "Proficiency in TypeScript, Python, and modern frameworks",
      "Familiarity with cloud infrastructure and REST/GraphQL APIs",
    ],
  },
];

const APPLICATION_STEPS = [
  "Application",
  "Conversation",
  "Practical Challenge",
  "Final Interview",
  "Welcome Aboard",
];

/* ─── Node Network ────────────────────────────────────── */
const NODES = [
  { id: "citizen", label: "Citizen", cx: 50, cy: 10 },
  { id: "operations", label: "Operations", cx: 84, cy: 36 },
  { id: "knowledge", label: "Knowledge", cx: 76, cy: 72 },
  { id: "infrastructure", label: "Infrastructure", cx: 24, cy: 72 },
  { id: "intelligence", label: "Intelligence", cx: 16, cy: 36 },
  { id: "decision", label: "Decision", cx: 50, cy: 50 },
  { id: "action", label: "Action", cx: 50, cy: 88 },
];

const EDGES = [
  ["citizen", "decision"],
  ["operations", "decision"],
  ["knowledge", "decision"],
  ["infrastructure", "decision"],
  ["intelligence", "decision"],
  ["decision", "action"],
  ["citizen", "operations"],
  ["citizen", "intelligence"],
  ["operations", "knowledge"],
  ["intelligence", "infrastructure"],
];

/* ─── Particle Canvas ─────────────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    type P = { x: number; y: number; vx: number; vy: number; r: number };
    let particles: P[] = [];
    let raf: number;

    const init = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      canvas.width = w;
      canvas.height = h;
      particles = Array.from({ length: 75 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.2 + 0.3,
      }));
    };

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,216,255,0.55)";
        ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = q.x - p.x;
          const dy = q.y - p.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(0,216,255,${(1 - d / 120) * 0.1})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };

    init();
    draw();
    const resizeObs = new ResizeObserver(init);
    resizeObs.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      resizeObs.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-35" />;
}

/* ─── Node Network SVG ────────────────────────────────── */
function NodeNetworkSVG() {
  const [hovered, setHovered] = useState<string | null>(null);
  const getNode = (id: string) => NODES.find((n) => n.id === id)!;

  return (
    <div className="relative w-full max-w-lg mx-auto select-none" style={{ paddingBottom: "90%" }}>
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <filter id="glow-node">
            <feGaussianBlur stdDeviation="1.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glow-line">
            <feGaussianBlur stdDeviation="0.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {EDGES.map(([from, to], i) => {
          const a = getNode(from);
          const b = getNode(to);
          const active = hovered === from || hovered === to;
          return (
            <line
              key={i}
              x1={a.cx} y1={a.cy}
              x2={b.cx} y2={b.cy}
              stroke={active ? "rgba(0,216,255,0.7)" : "rgba(0,216,255,0.18)"}
              strokeWidth={active ? 0.45 : 0.2}
              filter={active ? "url(#glow-line)" : undefined}
              style={{ transition: "stroke 0.3s, stroke-width 0.3s" }}
            />
          );
        })}
        {NODES.map((node) => {
          const active = hovered === node.id;
          const isCenter = node.id === "decision";
          const r = isCenter ? 4.5 : 2.8;
          const innerR = isCenter ? 1.8 : 1.1;
          return (
            <g
              key={node.id}
              onMouseEnter={() => setHovered(node.id)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: "pointer" }}
            >
              <circle
                cx={node.cx} cy={node.cy} r={r}
                fill="rgba(5,8,22,0.85)"
                stroke={active || isCenter ? "#00D8FF" : "rgba(0,216,255,0.35)"}
                strokeWidth={active ? 0.6 : 0.3}
                filter={active || isCenter ? "url(#glow-node)" : undefined}
                style={{ transition: "stroke 0.3s, stroke-width 0.3s" }}
              />
              <circle
                cx={node.cx} cy={node.cy} r={innerR}
                fill={active || isCenter ? "#00D8FF" : "rgba(0,216,255,0.55)"}
                style={{ transition: "fill 0.3s" }}
              />
            </g>
          );
        })}
      </svg>
      {NODES.map((node) => (
        <div
          key={node.id}
          className="absolute pointer-events-none text-center"
          style={{
            left: `${node.cx}%`,
            top: `${node.cy}%`,
            transform: node.cy > 50 ? "translate(-50%, 160%)" : "translate(-50%, -260%)",
            ...MONO,
            fontSize: "9px",
            letterSpacing: "0.1em",
            color: hovered === node.id || node.id === "decision" ? "#00D8FF" : "#AAB4C0",
            transition: "color 0.3s",
            whiteSpace: "nowrap",
          }}
        >
          {node.label.toUpperCase()}
        </div>
      ))}
    </div>
  );
}

/* ─── Pinned Scroll Hook ──────────────────────────────── */
function usePinnedScroll(
  ref: React.RefObject<HTMLDivElement | null>,
  count: number,
  setter: (i: number) => void
) {
  useEffect(() => {
    const fn = () => {
      const el = ref.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const scrolled = -top;
      const progress = scrolled / (height - window.innerHeight);
      setter(Math.min(count - 1, Math.max(0, Math.floor(progress * count))));
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, [ref, count, setter]);
}

/* ─── Shared Section Label ────────────────────────────── */
function SectionLabel({ children }: { children: string }) {
  return (
    <p
      className="text-[#00D8FF] uppercase mb-10"
      style={{ ...MONO, fontSize: "10px", letterSpacing: "0.4em" }}
    >
      {children}
    </p>
  );
}

/* ─── Main App ────────────────────────────────────────── */
export default function App() {
  const [navSolid, setNavSolid] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [manifestoIdx, setManifestoIdx] = useState(0);
  const [shiftIdx, setShiftIdx] = useState(0);
  const [philosIdx, setPhilosIdx] = useState(0);
  const [openCareer, setOpenCareer] = useState<number | null>(null);
  const [hoveredDeploy, setHoveredDeploy] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: "", org: "", email: "", inquiry: "", message: "" });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formState, setFormState] = useState<"idle" | "loading" | "success">("idle");

  const manifestoRef = useRef<HTMLDivElement>(null);
  const shiftRef = useRef<HTMLDivElement>(null);
  const philosRef = useRef<HTMLDivElement>(null);

  /* Nav scroll */
  useEffect(() => {
    const fn = () => setNavSolid(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  usePinnedScroll(manifestoRef, MANIFESTO.length, setManifestoIdx);
  usePinnedScroll(shiftRef, SHIFT_WORDS.length, setShiftIdx);
  usePinnedScroll(philosRef, PHILOSOPHY.length + 1, setPhilosIdx);

  /* Form */
  const validate = () => {
    const e: Record<string, string> = {};
    if (!formData.name.trim()) e.name = "Required";
    if (!formData.email.trim()) e.email = "Required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = "Enter a valid email";
    if (!formData.message.trim()) e.message = "Required";
    return e;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setFormErrors(e); return; }
    setFormErrors({});
    setFormState("loading");
    setTimeout(() => setFormState("success"), 1800);
  };

  const field = (key: keyof typeof formData) => ({
    value: formData[key],
    onChange: (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setFormData((p) => ({ ...p, [key]: ev.target.value })),
  });

  /* ─── Render ─────────────────────────────────────────── */
  return (
    <div className="bg-[#050816] text-white overflow-x-hidden" style={BODY}>
      {/* ── Navbar ─────────────────────────────────────── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: navSolid ? "rgba(5,8,22,0.95)" : "transparent",
          backdropFilter: navSolid ? "blur(16px)" : "none",
          borderBottom: navSolid ? "1px solid rgba(0,216,255,0.08)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
          <span
            className="text-white font-semibold"
            style={{ ...DISPLAY, letterSpacing: "0.22em", fontSize: "13px" }}
          >
            COGNITI
          </span>
          <div className="hidden md:flex items-center gap-8">
            {["Philosophy", "Careers", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-[#AAB4C0] hover:text-white transition-colors"
                style={{ fontSize: "13px", letterSpacing: "0.06em" }}
              >
                {link}
              </a>
            ))}
            <a
              href="#contact"
              className="px-5 py-2 text-[#00D8FF] hover:bg-[#00D8FF]/10 transition-colors"
              style={{
                border: "1px solid rgba(0,216,255,0.5)",
                fontSize: "13px",
                letterSpacing: "0.06em",
                ...DISPLAY,
              }}
            >
              Request a Meeting
            </a>
          </div>
          <button
            className="md:hidden text-white p-1"
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div
            className="md:hidden px-6 py-6 flex flex-col gap-5"
            style={{ background: "rgba(5,8,22,0.98)", borderTop: "1px solid rgba(0,216,255,0.08)" }}
          >
            {["Philosophy", "Careers", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-[#AAB4C0]"
                style={{ fontSize: "14px" }}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
            <a
              href="#contact"
              className="px-5 py-2.5 text-[#00D8FF] text-center"
              style={{ border: "1px solid rgba(0,216,255,0.5)", fontSize: "13px" }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Request a Meeting
            </a>
          </div>
        )}
      </nav>

      {/* ── Hero ───────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <ParticleCanvas />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_60%,rgba(0,216,255,0.04)_0%,transparent_70%)]" />
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
          <p
            className="text-[#00D8FF] uppercase mb-8"
            style={{ ...MONO, fontSize: "11px", letterSpacing: "0.45em" }}
          >
            COGNITI
          </p>
          <h1
            className="text-white leading-[1.02] tracking-tight mb-6"
            style={{
              ...DISPLAY,
              fontSize: "clamp(2.8rem, 8vw, 6.5rem)",
              fontWeight: 300,
            }}
          >
            Building Systems<br />That Think.
          </h1>
          <p
            className="text-[#AAB4C0] max-w-2xl mx-auto mb-12 leading-relaxed"
            style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)", fontWeight: 300 }}
          >
            We design and deploy intelligence infrastructure for governments, enterprises, and communities navigating decisions at scale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="px-8 py-3.5 font-medium hover:opacity-90 transition-opacity"
              style={{
                background: "#00D8FF",
                color: "#050816",
                fontSize: "14px",
                letterSpacing: "0.05em",
                ...DISPLAY,
              }}
            >
              Request a Meeting
            </a>
            <a
              href="#philosophy"
              className="px-8 py-3.5 text-white hover:border-white/40 transition-colors"
              style={{
                border: "1px solid rgba(255,255,255,0.2)",
                fontSize: "14px",
                letterSpacing: "0.05em",
              }}
            >
              Explore Our Philosophy
            </a>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <span style={{ ...MONO, fontSize: "9px", letterSpacing: "0.35em", color: "#AAB4C0" }}>
            SCROLL
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-[#00D8FF]/40 to-transparent" />
        </div>
      </section>

      {/* ── Manifesto ──────────────────────────────────── */}
      <div ref={manifestoRef} style={{ height: `${MANIFESTO.length * 100}vh` }}>
        <div className="sticky top-0 h-screen flex flex-col items-center justify-center bg-[#050816]">
          <SectionLabel>Manifesto</SectionLabel>
          <div className="grid w-full px-6 max-w-4xl mx-auto">
            {MANIFESTO.map((stmt, i) => (
              <p
                key={i}
                className="col-start-1 row-start-1 text-center text-white leading-tight"
                style={{
                  ...DISPLAY,
                  fontSize: "clamp(1.6rem, 4vw, 3.2rem)",
                  fontWeight: 300,
                  opacity: i === manifestoIdx ? 1 : 0,
                  transform: `translateY(${i === manifestoIdx ? 0 : i < manifestoIdx ? -20 : 20}px)`,
                  transition: "opacity 0.6s ease, transform 0.6s ease",
                  pointerEvents: i === manifestoIdx ? "auto" : "none",
                }}
              >
                {stmt}
              </p>
            ))}
          </div>
          <div className="mt-12 flex gap-1.5">
            {MANIFESTO.map((_, i) => (
              <div
                key={i}
                className="transition-all duration-500"
                style={{
                  width: i === manifestoIdx ? 20 : 4,
                  height: 2,
                  background: i === manifestoIdx ? "#00D8FF" : "rgba(0,216,255,0.25)",
                  borderRadius: 1,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── The Challenge ──────────────────────────────── */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <SectionLabel>The Challenge</SectionLabel>
            <h2
              className="text-white leading-tight"
              style={{ ...DISPLAY, fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 300 }}
            >
              The world is generating more decisions<br className="hidden lg:block" /> than it can handle.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5">
            {CHALLENGES.map((c, i) => (
              <div
                key={i}
                className="group p-8 lg:p-10 relative overflow-hidden"
                style={{ background: "#0a0f24", border: "1px solid rgba(0,216,255,0.08)" }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "radial-gradient(circle at 30% 30%, rgba(0,216,255,0.04), transparent 70%)" }}
                />
                <p
                  className="text-[#00D8FF] mb-6"
                  style={{ ...MONO, fontSize: "10px", letterSpacing: "0.35em" }}
                >
                  {c.sector.toUpperCase()}
                </p>
                <h3
                  className="text-white mb-4 leading-snug"
                  style={{ ...DISPLAY, fontSize: "clamp(1.1rem, 2vw, 1.4rem)", fontWeight: 400 }}
                >
                  {c.headline}
                </h3>
                <p className="text-[#AAB4C0] leading-relaxed mb-8" style={{ fontSize: "14px" }}>
                  {c.body}
                </p>
                <div className="flex flex-wrap gap-2">
                  {c.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[#AAB4C0]"
                      style={{
                        ...MONO,
                        fontSize: "9px",
                        letterSpacing: "0.15em",
                        border: "1px solid rgba(0,216,255,0.15)",
                        padding: "4px 10px",
                      }}
                    >
                      {tag.toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── The Shift ──────────────────────────────────── */}
      <div ref={shiftRef} style={{ height: `${SHIFT_WORDS.length * 100}vh` }}>
        <div className="sticky top-0 h-screen flex flex-col items-center justify-center bg-[#050816]">
          <SectionLabel>The Shift</SectionLabel>
          <div className="text-center px-6">
            <div className="grid mb-6" style={{ minHeight: "clamp(4rem, 14vw, 10rem)" }}>
              {SHIFT_WORDS.map((word, i) => (
                <p
                  key={word}
                  className="col-start-1 row-start-1 text-[#00D8FF]"
                  style={{
                    ...DISPLAY,
                    fontSize: "clamp(3rem, 12vw, 9rem)",
                    fontWeight: 200,
                    letterSpacing: "-0.02em",
                    opacity: i === shiftIdx ? 1 : 0,
                    transform: `translateY(${i === shiftIdx ? 0 : i < shiftIdx ? -30 : 30}px)`,
                    transition: "opacity 0.5s ease, transform 0.5s ease",
                    pointerEvents: i === shiftIdx ? "auto" : "none",
                  }}
                >
                  {word}
                </p>
              ))}
            </div>
            <h3
              className="text-white mb-3"
              style={{ ...DISPLAY, fontSize: "clamp(1rem, 2.5vw, 1.6rem)", fontWeight: 300 }}
            >
              From Information To Action.
            </h3>
            <p className="text-[#AAB4C0] max-w-xl mx-auto" style={{ fontSize: "15px" }}>
              Every step in the chain is a design decision. We design the entire chain.
            </p>
          </div>
          <div className="mt-12 flex items-center gap-3">
            {SHIFT_WORDS.map((w, i) => (
              <div key={w} className="flex items-center gap-3">
                <span
                  style={{
                    ...MONO,
                    fontSize: "9px",
                    letterSpacing: "0.2em",
                    color: i === shiftIdx ? "#00D8FF" : "rgba(170,180,192,0.4)",
                    transition: "color 0.4s",
                  }}
                >
                  {w.toUpperCase()}
                </span>
                {i < SHIFT_WORDS.length - 1 && (
                  <ArrowRight size={10} color="rgba(0,216,255,0.25)" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Living Architecture ────────────────────────── */}
      <section className="py-28 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionLabel>Living Architecture</SectionLabel>
              <h2
                className="text-white leading-tight mb-6"
                style={{ ...DISPLAY, fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300 }}
              >
                A Living Architecture<br />For Decisions.
              </h2>
              <p className="text-[#AAB4C0] leading-relaxed mb-8" style={{ fontSize: "15px" }}>
                Every node represents a layer of context. Every connection is an intelligence pathway. Together, they form a system that doesn't just process data — it reasons about it, routes it, and acts on it in real time.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {NODES.filter((n) => n.id !== "decision").map((n) => (
                  <div
                    key={n.id}
                    className="flex items-center gap-3"
                    style={{ padding: "12px 16px", background: "#0a0f24", border: "1px solid rgba(0,216,255,0.08)" }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00D8FF] opacity-60 shrink-0" />
                    <span style={{ ...MONO, fontSize: "11px", letterSpacing: "0.1em", color: "#AAB4C0" }}>
                      {n.label.toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,216,255,0.05), transparent)" }}
              />
              <NodeNetworkSVG />
            </div>
          </div>
        </div>
      </section>

      {/* ── Selected Deployments ───────────────────────── */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <SectionLabel>Selected Deployments</SectionLabel>
            <h2
              className="text-white leading-tight"
              style={{ ...DISPLAY, fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300 }}
            >
              Intelligence deployed where it matters.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0.5">
            {DEPLOYMENTS.map((d, i) => (
              <div
                key={i}
                className="group p-8 relative overflow-hidden cursor-default"
                style={{
                  background: hoveredDeploy === i ? "#0d1530" : "#0a0f24",
                  border: `1px solid ${hoveredDeploy === i ? "rgba(0,216,255,0.3)" : "rgba(0,216,255,0.08)"}`,
                  transform: hoveredDeploy === i ? "scale(1.015)" : "scale(1)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={() => setHoveredDeploy(i)}
                onMouseLeave={() => setHoveredDeploy(null)}
              >
                <div className="flex items-start justify-between mb-5">
                  <p
                    className="text-[#00D8FF]"
                    style={{ ...MONO, fontSize: "10px", letterSpacing: "0.3em" }}
                  >
                    {d.category.toUpperCase()}
                  </p>
                  <span
                    style={{
                      ...MONO,
                      fontSize: "9px",
                      letterSpacing: "0.15em",
                      color: "#AAB4C0",
                      border: "1px solid rgba(170,180,192,0.2)",
                      padding: "3px 8px",
                    }}
                  >
                    {d.region.toUpperCase()}
                  </span>
                </div>
                <p className="text-[#AAB4C0] leading-relaxed" style={{ fontSize: "14px" }}>
                  {d.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Philosophy ─────────────────────────────────── */}
      <div id="philosophy" ref={philosRef} style={{ height: `${(PHILOSOPHY.length + 1) * 100}vh` }}>
        <div className="sticky top-0 h-screen flex flex-col items-center justify-center bg-[#050816]">
          <SectionLabel>Philosophy</SectionLabel>
          {philosIdx < PHILOSOPHY.length ? (
            <>
              <div className="grid w-full px-6 max-w-3xl mx-auto">
                {PHILOSOPHY.map((stmt, i) => (
                  <p
                    key={i}
                    className="col-start-1 row-start-1 text-center text-white leading-tight"
                    style={{
                      ...DISPLAY,
                      fontSize: "clamp(1.4rem, 3.5vw, 2.6rem)",
                      fontWeight: 300,
                      opacity: i === philosIdx ? 1 : 0,
                      transform: `translateY(${i === philosIdx ? 0 : i < philosIdx ? -20 : 20}px)`,
                      transition: "opacity 0.6s ease, transform 0.6s ease",
                      pointerEvents: i === philosIdx ? "auto" : "none",
                    }}
                  >
                    {stmt}
                  </p>
                ))}
              </div>
              <div className="mt-12 flex gap-1.5">
                {PHILOSOPHY.map((_, i) => (
                  <div
                    key={i}
                    style={{
                      width: i === philosIdx ? 20 : 4,
                      height: 2,
                      background: i === philosIdx ? "#00D8FF" : "rgba(0,216,255,0.2)",
                      borderRadius: 1,
                      transition: "all 0.4s",
                    }}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center px-6">
              <div
                className="mx-auto mb-10 rounded-full"
                style={{
                  width: 80,
                  height: 80,
                  background: "radial-gradient(circle, rgba(0,216,255,0.3) 0%, rgba(0,216,255,0.05) 50%, transparent 70%)",
                  boxShadow: "0 0 60px rgba(0,216,255,0.3)",
                  animation: "pulse 2s ease-in-out infinite",
                }}
              />
              <h2
                className="text-white mb-4"
                style={{ ...DISPLAY, fontSize: "clamp(1.6rem, 4vw, 2.8rem)", fontWeight: 300 }}
              >
                Ready to build what comes next?
              </h2>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-[#00D8FF] hover:gap-3 transition-all"
                style={{ fontSize: "15px", ...DISPLAY }}
              >
                Start the Conversation <ArrowRight size={16} />
              </a>
            </div>
          )}
        </div>
      </div>

      {/* ── Careers ────────────────────────────────────── */}
      <section id="careers" className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16">
            <SectionLabel>Careers</SectionLabel>
            <h2
              className="text-white leading-tight mb-4"
              style={{ ...DISPLAY, fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 300 }}
            >
              Build What Comes Next.
            </h2>
            <p className="text-[#AAB4C0]" style={{ fontSize: "16px" }}>
              We are a small team working on a large problem. Every person here shapes the direction of what we build.
            </p>
          </div>

          {/* Application flow stepper */}
          <div className="mb-16 overflow-x-auto">
            <div className="flex items-center gap-0 min-w-max">
              {APPLICATION_STEPS.map((step, i) => (
                <div key={step} className="flex items-center">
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
                    <span
                      className="text-[#AAB4C0] whitespace-nowrap"
                      style={{ ...MONO, fontSize: "9px", letterSpacing: "0.15em" }}
                    >
                      {step.toUpperCase()}
                    </span>
                  </div>
                  {i < APPLICATION_STEPS.length - 1 && (
                    <div
                      className="mb-5"
                      style={{ width: 40, height: 1, background: "rgba(0,216,255,0.2)" }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Career accordion */}
          <div className="flex flex-col gap-0.5">
            {CAREERS.map((c, i) => (
              <div
                key={i}
                style={{ background: "#0a0f24", border: "1px solid rgba(0,216,255,0.08)" }}
              >
                <button
                  className="w-full flex items-center justify-between text-left p-6 group hover:bg-[#0d1228] transition-colors"
                  onClick={() => setOpenCareer(openCareer === i ? null : i)}
                >
                  <div>
                    <p
                      className="text-white mb-1"
                      style={{ ...DISPLAY, fontSize: "18px", fontWeight: 400 }}
                    >
                      {c.role}
                    </p>
                    <p className="text-[#AAB4C0]" style={{ fontSize: "13px" }}>
                      {c.overview}
                    </p>
                  </div>
                  <ChevronDown
                    size={18}
                    className="text-[#00D8FF] shrink-0 ml-4 transition-transform duration-300"
                    style={{ transform: openCareer === i ? "rotate(180deg)" : "rotate(0deg)" }}
                  />
                </button>
                {openCareer === i && (
                  <div className="px-6 pb-8 border-t border-[#00D8FF]/08">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                      <div>
                        <p
                          className="text-[#00D8FF] mb-4"
                          style={{ ...MONO, fontSize: "10px", letterSpacing: "0.3em" }}
                        >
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
                        <p
                          className="text-[#00D8FF] mb-4"
                          style={{ ...MONO, fontSize: "10px", letterSpacing: "0.3em" }}
                        >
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
                      <button
                        className="px-6 py-2.5 text-[#00D8FF] hover:bg-[#00D8FF]/10 transition-colors"
                        style={{
                          border: "1px solid rgba(0,216,255,0.5)",
                          fontSize: "13px",
                          letterSpacing: "0.08em",
                          ...DISPLAY,
                        }}
                      >
                        Apply for this Role
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ────────────────────────────────────── */}
      <section id="contact" className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <SectionLabel>Contact</SectionLabel>
              <h2
                className="text-white leading-tight mb-6"
                style={{ ...DISPLAY, fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300 }}
              >
                Start The<br />Conversation.
              </h2>
              <p className="text-[#AAB4C0] leading-relaxed mb-10" style={{ fontSize: "15px" }}>
                We work with governments, enterprises, and communities. If you are navigating decisions at scale, we want to hear from you.
              </p>
              <div className="flex flex-col gap-4">
                {["Request a Meeting", "Partnership Inquiry", "Investor Conversation", "Career Application", "General Contact"].map((type) => (
                  <div key={type} className="flex items-center gap-3">
                    <div className="w-1 h-1 rounded-full bg-[#00D8FF]" />
                    <span className="text-[#AAB4C0]" style={{ fontSize: "14px" }}>
                      {type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              {formState === "success" ? (
                <div
                  className="flex flex-col items-center justify-center h-full text-center py-16"
                  style={{ border: "1px solid rgba(0,216,255,0.15)", background: "#0a0f24" }}
                >
                  <div
                    className="mb-6 rounded-full"
                    style={{
                      width: 60,
                      height: 60,
                      background: "radial-gradient(circle, rgba(0,216,255,0.25), transparent 70%)",
                      boxShadow: "0 0 40px rgba(0,216,255,0.2)",
                    }}
                  />
                  <h3
                    className="text-white mb-3"
                    style={{ ...DISPLAY, fontSize: "22px", fontWeight: 400 }}
                  >
                    Message Received.
                  </h3>
                  <p className="text-[#AAB4C0]" style={{ fontSize: "14px", maxWidth: 280 }}>
                    Thank you. Your message has been received. We will be in touch shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  {(
                    [
                      { key: "name", label: "Name", type: "text", placeholder: "Your name" },
                      { key: "org", label: "Organization", type: "text", placeholder: "Your organization" },
                      { key: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                    ] as const
                  ).map(({ key, label, type, placeholder }) => (
                    <div key={key}>
                      <label
                        className="block text-[#AAB4C0] mb-1.5"
                        style={{ ...MONO, fontSize: "10px", letterSpacing: "0.25em" }}
                      >
                        {label.toUpperCase()}
                      </label>
                      <input
                        type={type}
                        placeholder={placeholder}
                        {...field(key)}
                        className="w-full text-white placeholder-[#AAB4C0]/40 outline-none focus:ring-0"
                        style={{
                          background: "#0d1228",
                          border: formErrors[key]
                            ? "1px solid #d4183d"
                            : "1px solid rgba(0,216,255,0.15)",
                          padding: "12px 14px",
                          fontSize: "14px",
                          transition: "border-color 0.2s",
                        }}
                        onFocus={(e) =>
                          (e.currentTarget.style.borderColor = "rgba(0,216,255,0.5)")
                        }
                        onBlur={(e) =>
                          (e.currentTarget.style.borderColor = formErrors[key]
                            ? "#d4183d"
                            : "rgba(0,216,255,0.15)")
                        }
                      />
                      {formErrors[key] && (
                        <p className="text-red-400 mt-1" style={{ fontSize: "11px" }}>
                          {formErrors[key]}
                        </p>
                      )}
                    </div>
                  ))}
                  <div>
                    <label
                      className="block text-[#AAB4C0] mb-1.5"
                      style={{ ...MONO, fontSize: "10px", letterSpacing: "0.25em" }}
                    >
                      INQUIRY TYPE
                    </label>
                    <select
                      {...field("inquiry")}
                      className="w-full text-white outline-none appearance-none"
                      style={{
                        background: "#0d1228",
                        border: "1px solid rgba(0,216,255,0.15)",
                        padding: "12px 14px",
                        fontSize: "14px",
                        color: formData.inquiry ? "#fff" : "#AAB4C0",
                      }}
                    >
                      <option value="" style={{ background: "#0d1228" }}>
                        Select an inquiry type
                      </option>
                      {["Request a Meeting", "Partnership Inquiry", "Investor Conversation", "Career Application", "General Contact"].map(
                        (o) => (
                          <option key={o} value={o} style={{ background: "#0d1228" }}>
                            {o}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                  <div>
                    <label
                      className="block text-[#AAB4C0] mb-1.5"
                      style={{ ...MONO, fontSize: "10px", letterSpacing: "0.25em" }}
                    >
                      MESSAGE
                    </label>
                    <textarea
                      rows={5}
                      placeholder="Tell us about your context and what you're navigating..."
                      {...field("message")}
                      className="w-full text-white placeholder-[#AAB4C0]/40 outline-none resize-none"
                      style={{
                        background: "#0d1228",
                        border: formErrors.message
                          ? "1px solid #d4183d"
                          : "1px solid rgba(0,216,255,0.15)",
                        padding: "12px 14px",
                        fontSize: "14px",
                      }}
                      onFocus={(e) =>
                        (e.currentTarget.style.borderColor = "rgba(0,216,255,0.5)")
                      }
                      onBlur={(e) =>
                        (e.currentTarget.style.borderColor = formErrors.message
                          ? "#d4183d"
                          : "rgba(0,216,255,0.15)")
                      }
                    />
                    {formErrors.message && (
                      <p className="text-red-400 mt-1" style={{ fontSize: "11px" }}>
                        {formErrors.message}
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={formState === "loading"}
                    className="flex items-center justify-center gap-2 py-3.5 font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
                    style={{
                      background: "#00D8FF",
                      color: "#050816",
                      fontSize: "14px",
                      letterSpacing: "0.06em",
                      ...DISPLAY,
                    }}
                  >
                    {formState === "loading" ? (
                      <>
                        <div
                          className="rounded-full border-2 border-[#050816]/30 border-t-[#050816]"
                          style={{ width: 16, height: 16, animation: "spin 0.8s linear infinite" }}
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        Start The Conversation
                        <Send size={14} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────── */}
      <footer
        className="py-12 px-6"
        style={{ borderTop: "1px solid rgba(0,216,255,0.08)" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p
              className="text-white mb-1 font-semibold"
              style={{ ...DISPLAY, letterSpacing: "0.2em", fontSize: "13px" }}
            >
              COGNITI
            </p>
            <p className="text-[#AAB4C0]" style={{ fontSize: "12px" }}>
              Building Systems That Think.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a href="#philosophy" className="text-[#AAB4C0] hover:text-white transition-colors" style={{ fontSize: "12px" }}>
              Philosophy
            </a>
            <a href="#careers" className="text-[#AAB4C0] hover:text-white transition-colors" style={{ fontSize: "12px" }}>
              Careers
            </a>
            <a href="#contact" className="text-[#AAB4C0] hover:text-white transition-colors" style={{ fontSize: "12px" }}>
              Contact
            </a>
          </div>
          <p className="text-[#AAB4C0]" style={{ ...MONO, fontSize: "11px" }}>
            © 2025 Cogniti. All rights reserved.
          </p>
        </div>
      </footer>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(0.95); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #050816; }
        ::-webkit-scrollbar-thumb { background: rgba(0,216,255,0.2); border-radius: 2px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(0,216,255,0.4); }
      `}</style>
    </div>
  );
}
