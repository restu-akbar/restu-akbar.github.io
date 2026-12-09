import { useEffect, useRef } from "react";
import "./Cursor.css";

const INTERACTIVE = "a, button, summary, input, textarea, [role='button'], .project__open";

// A soft ring that eases toward the pointer and grows over interactive elements.
// Mouse only: it never mounts on touch devices or when the user asks for reduced motion.
const Cursor = () => {
  const ring = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = ring.current;
    if (!fine || calm || !el) return undefined;

    let x = -100, y = -100, rx = x, ry = y, raf = 0, seen = false;

    const frame = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      el.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(frame);
    };

    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!seen) {
        seen = true;
        rx = x;
        ry = y;
        el.classList.add("is-on");
        raf = requestAnimationFrame(frame);
      }
      el.classList.toggle("is-link", !!e.target.closest?.(INTERACTIVE));
    };
    const down = () => el.classList.add("is-down");
    const up = () => el.classList.remove("is-down");
    const leave = () => el.classList.remove("is-on");
    const enter = () => seen && el.classList.add("is-on");

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.documentElement.addEventListener("mouseleave", leave);
    document.documentElement.addEventListener("mouseenter", enter);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.removeEventListener("mouseenter", enter);
    };
  }, []);

  return <div className="cursor" ref={ring} aria-hidden="true" />;
};

export default Cursor;
