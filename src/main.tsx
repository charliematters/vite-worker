import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

const worker = new Worker(new URL("./worker.ts", import.meta.url), {
  type: "module",
});

console.log(worker);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
