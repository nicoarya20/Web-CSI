import { createRoot } from "react-dom/client";
import { lazy, Suspense } from "react";
import App from "./app/App.tsx";
import "./styles/index.css";

const IS_DEV = import.meta.env.DEV;

// Lazy-load inspector so it's excluded from production bundles
const DevInspectorLazy = IS_DEV
  ? lazy(() =>
      import("./app/components/dev-inspector").then((m) => ({
        default: m.DevInspector,
      }))
    )
  : null;

const InspectorWrapper = ({ children }: { children: React.ReactNode }) =>
  DevInspectorLazy ? (
    <Suspense fallback={<>{children}</>}>
      <DevInspectorLazy>{children}</DevInspectorLazy>
    </Suspense>
  ) : (
    <>{children}</>
  );

createRoot(document.getElementById("root")!).render(
  <InspectorWrapper>
    <App />
  </InspectorWrapper>
);
