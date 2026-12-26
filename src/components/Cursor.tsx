import { useEffect, useRef } from "react";
import "./styles/Cursor.css";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let hover = false;
    let rafId = 0;
    let isLoopRunning = false;
    const cursor = cursorRef.current!;
    const mousePos = { x: -100, y: -100 };
    const cursorPos = { x: -100, y: -100 };
    let hasMoved = false;

    const loop = () => {
      if (hover || document.hidden) {
        isLoopRunning = false;
        return;
      }
      const dx = mousePos.x - cursorPos.x;
      const dy = mousePos.y - cursorPos.y;
      cursorPos.x += dx / 5;
      cursorPos.y += dy / 5;
      cursor.style.transform = `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`;

      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        rafId = requestAnimationFrame(loop);
      } else {
        cursorPos.x = mousePos.x;
        cursorPos.y = mousePos.y;
        cursor.style.transform = `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`;
        isLoopRunning = false;
      }
    };

    const startLoop = () => {
      if (!isLoopRunning && !hover) {
        isLoopRunning = true;
        rafId = requestAnimationFrame(loop);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!hasMoved) {
        hasMoved = true;
        cursorPos.x = e.clientX;
        cursorPos.y = e.clientY;
        cursor.style.opacity = "1";
      }
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
      startLoop();
    };
    document.addEventListener("mousemove", handleMouseMove, { passive: true });

    const handleMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        "[data-cursor]"
      ) as HTMLElement | null;
      if (!target) return;

      const rect = target.getBoundingClientRect();
      if (target.dataset.cursor === "icons") {
        cursor.classList.add("cursor-icons");
        cursorPos.x = rect.left;
        cursorPos.y = rect.top;
        cursor.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
        cursor.style.setProperty("--cursorH", `${rect.height}px`);
        hover = true;
      } else if (target.dataset.cursor === "disable") {
        cursor.classList.add("cursor-disable");
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        "[data-cursor]"
      ) as HTMLElement | null;
      if (!target) return;

      const related = (e.relatedTarget as HTMLElement | null)?.closest(
        "[data-cursor]"
      );
      if (related === target) return;

      cursor.classList.remove("cursor-disable", "cursor-icons");
      hover = false;
      startLoop();
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
