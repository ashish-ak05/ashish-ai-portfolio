"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";

export function EngineeringBackground() {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);

  useEffect(() => {
    if (prefersReducedMotion) return;

    function handleMouseMove(event: MouseEvent) {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY, prefersReducedMotion]);

  const darkSpotlight = useMotionTemplate`radial-gradient(500px circle at ${mouseX}px ${mouseY}px, rgba(16, 185, 129, 0.07), transparent 80%)`;
  const lightSpotlight = useMotionTemplate`radial-gradient(500px circle at ${mouseX}px ${mouseY}px, rgba(6, 182, 212, 0.08), transparent 80%)`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Layer 1: 32px Architectural Blueprint Grid + Radial Vignette */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(9,9,11,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(9,9,11,0.06)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]" />

      {/* Layer 2: Ambient Dual-Aura Glows */}
      <div className="absolute -top-28 -left-24 h-[440px] w-[440px] rounded-full bg-emerald-500/15 blur-[120px] dark:bg-emerald-500/10" />
      <div className="absolute top-1/4 -right-28 h-[480px] w-[480px] rounded-full bg-sky-500/15 blur-[130px] dark:bg-cyan-500/10" />

      {/* Layer 3: Interactive Cursor Spotlight */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            className="absolute inset-0 block dark:hidden"
            style={{ background: lightSpotlight }}
          />
          <motion.div
            className="absolute inset-0 hidden dark:block"
            style={{ background: darkSpotlight }}
          />
        </>
      )}
    </div>
  );
}

export default EngineeringBackground;
