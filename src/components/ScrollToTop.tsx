"use client";
import { useEffect, useRef, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const MIN_MS = 250;     // lower = snappier
const MAX_MS = 800;     // cap so long pages aren’t too slow
const SPEED_PX_PER_MS = 3.2; // higher = faster (e.g., 4.0 is very quick)

// nice & snappy easing
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scrollToTop = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo(0, 0);
      return;
    }

    const start = window.scrollY;
    if (start <= 0) return;

    // duration scales with distance, but stays within the min/max window
    const duration =
      Math.min(MAX_MS, Math.max(MIN_MS, start / SPEED_PX_PER_MS));

    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = easeOutCubic(t);
      window.scrollTo(0, Math.round(start * (1 - eased)));
      if (t < 1) rafRef.current = requestAnimationFrame(step);
    };

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(step);
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-18 right-6 p-3 rounded-full bg-[#2D3691] text-white shadow-lg
                  transition duration-300 z-10 hover:bg-[#1f266b]
                  ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
    >
      <FaArrowUp size={18} />
    </button>
  );
};

export default ScrollToTop;
