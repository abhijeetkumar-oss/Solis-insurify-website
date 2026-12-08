"use client";
import { useEffect, useRef, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const MIN_MS = 250;
const MAX_MS = 800;
const SPEED_PX_PER_MS = 3.2;

// nice & snappy easing
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0); // 0..1
  const rafRef = useRef<number | null>(null);

  // circle metrics (keep small for crisp ring)
  const size = 48;
  const stroke = 4;
  const r = (size - stroke) / 2; // radius
  const C = 2 * Math.PI * r; // circumference

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop; // or window.pageYOffset
      const scrollable = doc.scrollHeight - doc.clientHeight;
      const pct = scrollable > 0 ? scrollTop / scrollable : 0;
      setProgress(Math.min(1, Math.max(0, pct)));
      setIsVisible(scrollTop > 300);
    };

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

    const duration = Math.min(MAX_MS, Math.max(MIN_MS, start / SPEED_PX_PER_MS));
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

  // strokeDashoffset so the ring fills as you scroll (0 = full, C = empty)
  const dashOffset = C * (1 - progress);

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-18 right-6 z-10 transition duration-300
                  ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
    >
      <div className="relative">
        {/* Progress ring */}
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="drop-shadow-md"
          aria-hidden="true"
        >
          {/* background track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke="rgba(0,0,0,0.1)"
            strokeWidth={stroke}
            fill="none"
          />
          {/* progress arc (rotated so it starts at top) */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke="#F26422"
            strokeWidth={stroke}
            fill="none"
            strokeLinecap="round"
            style={{
              transform: "rotate(-90deg)",
              transformOrigin: "50% 50%",
              strokeDasharray: C,
              strokeDashoffset: dashOffset,
              transition: "stroke-dashoffset 120ms linear",
            }}
          />
        </svg>

        {/* Inner action button */}
        <div
          className="absolute inset-1 flex items-center justify-center rounded-full bg-[#2D3691] text-white
                     shadow-lg hover:bg-[#1f266b] transition-colors"
        >
          <FaArrowUp size={18} />
        </div>
      </div>
    </button>
  );
};

export default ScrollToTop;
