const DISPLAY = { fontFamily: "'Outfit', sans-serif" } as const;
const MONO = { fontFamily: "'JetBrains Mono', monospace" } as const;

export function Footer() {
  return (
    <footer className="py-12 px-6" style={{ borderTop: "1px solid rgba(0,216,255,0.08)" }}>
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
          {["Philosophy", "Careers", "Contact"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-[#AAB4C0] hover:text-white transition-colors"
              style={{ fontSize: "12px" }}
            >
              {link}
            </a>
          ))}
        </div>
        <p className="text-[#AAB4C0]" style={{ ...MONO, fontSize: "11px" }}>
          © 2026 Cogniti. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
