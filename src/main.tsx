import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./effects.css";

const Guests = lazy(() => import("./components/Guests"));
const isList = new URLSearchParams(location.search).has("lista");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Suspense fallback={null}>{isList ? <Guests /> : <App />}</Suspense>
  </StrictMode>
);
