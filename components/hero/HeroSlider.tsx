"use client";

import { useEffect, useRef, useState } from "react";
import { heroSlides } from "./heroSlides";
import HeroSlide from "./HeroSlide";

const AUTO_SCROLL_MS = 3000;

// Ports the original vanilla-JS carousel (goTo, autoplay, touch swipe, mouse
// drag) into a small React component. Behavior is kept 1:1 with the
// approved design — only the state management moved to React.
export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const total = heroSlides.length;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef({ x: 0, y: 0 });
  const mouseStart = useRef<number | null>(null);

  const goTo = (i: number) => {
    setIndex(((i % total) + total) % total);
  };

  const startAutoScroll = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, AUTO_SCROLL_MS);
  };

  const pauseAutoScroll = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  };

  useEffect(() => {
    startAutoScroll();
    return () => pauseAutoScroll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goTo(index + 1);
      if (e.key === "ArrowLeft") goTo(index - 1);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const slide = heroSlides[index];

  return (
    <div className="app">
      <div className="bg-layer" style={{ backgroundColor: slide.bg }} />
      <div
        className="glow"
        style={{
          background: `radial-gradient(circle, ${slide.glow}55, transparent 62%)`
        }}
      />
      <div className="vignette" />

      <div
        className="viewport"
        ref={viewportRef}
        onTouchStart={(e) => {
          touchStart.current = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY
          };
        }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchStart.current.x;
          const dy = e.changedTouches[0].clientY - touchStart.current.y;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
            goTo(dx < 0 ? index + 1 : index - 1);
            startAutoScroll();
          }
        }}
        onMouseDown={(e) => {
          mouseStart.current = e.clientX;
        }}
        onMouseUp={(e) => {
          if (mouseStart.current === null) return;
          const dx = e.clientX - mouseStart.current;
          mouseStart.current = null;
          if (Math.abs(dx) > 60) {
            goTo(dx < 0 ? index + 1 : index - 1);
            startAutoScroll();
          }
        }}
      >
        <div
          className="track"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {heroSlides.map((s, n) => (
            <HeroSlide key={s.id} slide={s} isActive={n === index} />
          ))}
        </div>
      </div>

      <div className="slide-controls">
        <span className="counter">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <div className="dots">
          {heroSlides.map((s, n) => (
            <button
              key={s.id}
              className={`dot${n === index ? " active" : ""}`}
              aria-label={`Slide ${n + 1}`}
              onClick={() => {
                goTo(n);
                startAutoScroll();
              }}
            />
          ))}
        </div>
        <button
          className="arrow-btn"
          aria-label="Previous flavor"
          onClick={() => {
            goTo(index - 1);
            startAutoScroll();
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4}>
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>
        <button
          className="arrow-btn"
          aria-label="Next flavor"
          onClick={() => {
            goTo(index + 1);
            startAutoScroll();
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4}>
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      <div className="scroll-cue" onClick={() => {
        document.getElementById("shopPage")?.scrollIntoView({ behavior: "smooth" });
      }}>
        Shop
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </div>
  );
}
