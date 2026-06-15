const MONO = { fontFamily: "'JetBrains Mono', monospace" } as const;

export function SectionLabel({ children }: { children: string }) {
  return (
    <p
      className="text-[#00D8FF] uppercase mb-10"
      style={{ ...MONO, fontSize: "10px", letterSpacing: "0.4em" }}
    >
      {children}
    </p>
  );
}
