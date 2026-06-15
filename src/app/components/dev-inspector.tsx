import { useEffect, useRef, useState } from "react";

interface OverlayInfo {
  rect: DOMRect;
  label: string;
}

function getInspectorData(el: Element): { filePath: string; line: number; column: number } | null {
  let current: Element | null = el;
  while (current && current !== document.body) {
    const filePath = current.getAttribute("data-inspector-relative-path");
    const line = current.getAttribute("data-inspector-line");
    const column = current.getAttribute("data-inspector-column");
    if (filePath && line) {
      return { filePath, line: Number(line), column: Number(column ?? 1) };
    }
    current = current.parentElement;
  }
  return null;
}

export function DevInspector({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(false);
  const [overlay, setOverlay] = useState<OverlayInfo | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const targetElRef = useRef<Element | null>(null);

  // Keyboard: Ctrl+Shift+Cmd+C (Mac) / Ctrl+Shift+Alt+C (Win/Linux) to toggle, Escape to exit
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const isMac = /mac/i.test(navigator.platform);
      const isToggle = isMac
        ? e.ctrlKey && e.shiftKey && e.metaKey && e.key === "C"
        : e.ctrlKey && e.shiftKey && e.altKey && e.key === "C";

      if (isToggle) {
        e.preventDefault();
        setActive((prev) => !prev);
      } else if (e.key === "Escape") {
        setActive(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Clear overlay when inspector deactivates
  useEffect(() => {
    if (!active) {
      setOverlay(null);
      targetElRef.current = null;
    }
  }, [active]);

  // Hover and click handlers while active
  useEffect(() => {
    if (!active) return;

    const onMove = (e: MouseEvent) => {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (!el || (el as HTMLElement).closest("[data-dev-inspector]")) return;

      const data = getInspectorData(el);
      if (!data) {
        setOverlay(null);
        targetElRef.current = null;
        return;
      }

      // Walk up to the element that directly holds the data attr
      let target: Element | null = el;
      while (target && !target.getAttribute("data-inspector-line")) {
        target = target.parentElement;
      }

      if (target) {
        targetElRef.current = target;
        setOverlay({ rect: target.getBoundingClientRect(), label: `${data.filePath}:${data.line}` });
        setMousePos({ x: e.clientX, y: e.clientY });
      }
    };

    const onClick = async (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const el = targetElRef.current;
      if (!el) return;
      const data = getInspectorData(el);
      if (!data) return;

      setActive(false);

      try {
        await navigator.clipboard.writeText(`${data.filePath}:${data.line}`);
      } catch {}

      try {
        await fetch("/__open-in-editor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            relativePath: data.filePath,
            lineNumber: data.line,
            columnNumber: data.column,
          }),
        });
      } catch (err) {
        console.error("[DevInspector] failed to open editor:", err);
      }
    };

    window.addEventListener("mousemove", onMove, true);
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("mousemove", onMove, true);
      window.removeEventListener("click", onClick, true);
    };
  }, [active]);

  return (
    <>
      {children}
      {active && (
        <>
          <style>{`body, body * { cursor: crosshair !important; }`}</style>
          {overlay && (
            <div
              data-dev-inspector
              style={{
                position: "fixed",
                top: overlay.rect.top,
                left: overlay.rect.left,
                width: overlay.rect.width,
                height: overlay.rect.height,
                outline: "2px solid #3b82f6",
                backgroundColor: "rgba(59,130,246,0.15)",
                pointerEvents: "none",
                zIndex: 9998,
                boxSizing: "border-box",
              }}
            />
          )}
          {overlay && (
            <div
              data-dev-inspector
              style={{
                position: "fixed",
                top: Math.min(mousePos.y + 18, window.innerHeight - 40),
                left: Math.min(mousePos.x + 14, window.innerWidth - 320),
                backgroundColor: "#0f172a",
                color: "#94a3b8",
                border: "1px solid #1e293b",
                padding: "3px 8px",
                borderRadius: 4,
                fontSize: 11,
                fontFamily: "monospace",
                pointerEvents: "none",
                zIndex: 9999,
                whiteSpace: "nowrap",
              }}
            >
              {overlay.label}
            </div>
          )}
        </>
      )}
    </>
  );
}
