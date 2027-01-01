import { useEffect, useRef } from "react";

// Scroll progress bar, and a soft glow that follows the pointer on cards.
export default function Effects() {
  const bar = useRef(null);
  useEffect(() => {
    const scroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const move = (e) => {
      const card = e.target.closest?.(".lift, .tile");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    return () => { window.removeEventListener("scroll", scroll); window.removeEventListener("pointermove", move); };
  }, []);
  return <div ref={bar} className="progress" aria-hidden="true" />;
}
