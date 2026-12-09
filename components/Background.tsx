"use client";

import { useEffect, useRef } from "react";

/** Animated blobs, grid overlay and the cursor glow that follows the mouse. */
export default function Background() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || !window.matchMedia("(pointer: fine)").matches) return;

    let gx = window.innerWidth / 2;
    let gy = window.innerHeight / 2;
    let cx = gx;
    let cy = gy;
    let frame = 0;

    const onMove = (e: MouseEvent) => {
      gx = e.clientX;
      gy = e.clientY;
    };

    const render = () => {
      cx += (gx - cx) * 0.12;
      cy += (gy - cy) * 0.12;
      glow.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
      frame = requestAnimationFrame(render);
    };

    document.addEventListener("mousemove", onMove);
    frame = requestAnimationFrame(render);
    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="bg">
        <div className="blob blob--1" />
        <div className="blob blob--2" />
        <div className="blob blob--3" />
      </div>
      <div className="grid-overlay" />
      <div className="cursor-glow" ref={glowRef} />
    </>
  );
}
