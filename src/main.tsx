import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";

import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";

import "./index.css";

// Crawler / screenshot safety: scroll-reveal animations (framer-motion's
// initial=opacity:0) only fire when the user actually scrolls. SEO bots,
// social-card crawlers, and print/screenshot capture never trigger the
// IntersectionObserver, so content gets stuck invisible. After a short
// delay, mark the document so a global CSS rule reveals anything still
// hidden. Real users animate normally because IntersectionObserver fires
// inside <16ms when content is above the fold.
const revealAll = () => document.documentElement.setAttribute("data-reveal-all", "true");
if (typeof window !== "undefined") {
  // 600ms is short enough to be invisible to a real user who's about to
  // scroll, long enough that scroll-reveal animations have a chance to fire
  // naturally on above-the-fold content before the fallback kicks in.
  if (document.readyState === "complete") {
    setTimeout(revealAll, 600);
  } else {
    window.addEventListener("load", () => setTimeout(revealAll, 600), { once: true });
  }
}

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);
