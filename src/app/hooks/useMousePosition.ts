import { useEffect, useRef } from "react";

export function useMousePosition() {
  const pos = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", fn, { passive: true });
    return () => window.removeEventListener("mousemove", fn);
  }, []);

  return pos;
}
