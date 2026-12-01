"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/** Scroll con inercia, igual que en kodevon.com. Se apaga si el sistema pide menos movimiento; en táctil queda el nativo. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // stopInertiaOnNavigate: este layout persiste entre páginas; sin esto la inercia seguiría en la página nueva.
    const lenis = new Lenis({ lerp: 0.1, anchors: true, autoRaf: true, stopInertiaOnNavigate: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
