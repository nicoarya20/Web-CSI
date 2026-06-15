import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const DISPLAY = { fontFamily: "'Outfit', sans-serif" } as const;

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setSolid(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: solid ? "rgba(5,8,22,0.95)" : "transparent",
        backdropFilter: solid ? "blur(16px)" : "none",
        borderBottom: solid ? "1px solid rgba(0,216,255,0.08)" : "none",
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
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {mobileOpen && (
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
              onClick={() => setMobileOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="px-5 py-2.5 text-[#00D8FF] text-center"
            style={{ border: "1px solid rgba(0,216,255,0.5)", fontSize: "13px" }}
            onClick={() => setMobileOpen(false)}
          >
            Request a Meeting
          </a>
        </div>
      )}
    </nav>
  );
}
