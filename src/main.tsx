import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import V2App from "./v2/V2App.tsx";

// The previous 3D site is still in the repo. To switch back, render <App />
// from "./App.tsx" here and import "./index.css" again.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <V2App />
  </StrictMode>
);
