"use client";

import { useEffect, useRef } from "react";
import type { Hero } from "@/lib/site-content";

export default function HeroSection({ title, buttonText, buttonLink }: Hero) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";

    const numPlanets = 15;

    for (let i = 0; i < numPlanets; i++) {
      const planet = document.createElement("div");
      planet.className = "absolute top-1/2 left-1/2 rounded-full animate-[orbit_linear_infinite]";

      const size = Math.random() * 50 + 10;
      const radius =
        (Math.random() * 0.4 + 0.1) *
        Math.min(window.innerWidth, window.innerHeight);
      const duration = Math.random() * 100 + 50;
      const direction = Math.random() > 0.5 ? "normal" : "reverse";
      const phase = Math.random() * 100;

      planet.style.width = `${size}px`;
      planet.style.height = `${size}px`;
      planet.style.transformOrigin = "center center";
      planet.style.setProperty("--radius", `${radius}px`);
      planet.style.animationDuration = `${duration}s`;
      planet.style.animationDirection = direction;
      planet.style.background = `linear-gradient(90deg, rgba(45, 10, 18, 1) ${phase - 30
        }%, rgba(186, 12, 47, 0.4) ${phase}%, rgba(45, 10, 18, 1) ${phase + 30}%)`;

      container.appendChild(planet);
    }
  }, []);

  return (
    <section className="min-h-[calc(100vh-76px)] flex items-center justify-center relative overflow-hidden text-center border-b border-white/10">
      <style jsx>{`
        .steel-title {
          color: transparent;
          -webkit-background-clip: text;
          background-clip: text;
          background-image:
            /* fine brushed grain */
            repeating-linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.07) 0px,
              rgba(0, 0, 0, 0.1) 1px,
              rgba(255, 255, 255, 0) 2px,
              rgba(0, 0, 0, 0.06) 3px
            ),
            /* horizontal sheen sweeping across the plate */
            linear-gradient(
              100deg,
              rgba(255, 255, 255, 0) 25%,
              rgba(255, 255, 255, 0.4) 50%,
              rgba(255, 255, 255, 0) 75%
            ),
            /* banded steel body, bright top edge, dark mid, cool lower tone */
            linear-gradient(
              180deg,
              #f4f7fa 0%,
              #aab4bf 28%,
              #5d6772 52%,
              #8f9aa6 70%,
              #cfd6de 86%,
              #7b8590 100%
            );
          background-size: 100% 100%, 100% 100%, 100% 100%;
          filter: drop-shadow(0 1px 0 rgba(255, 255, 255, 0.25))
            drop-shadow(0 3px 6px rgba(0, 0, 0, 0.8))
            drop-shadow(0 0 18px rgba(120, 170, 220, 0.25));
        }
        @keyframes orbit {
          from {
            transform: rotate(0deg) translateX(var(--radius)) rotate(0deg);
          }
          to {
            transform: rotate(360deg) translateX(var(--radius)) rotate(-360deg);
          }
        }
      `}</style>

      <div ref={containerRef} className="absolute inset-0 z-[1]" />

      <div className="relative z-10 px-4 flex flex-col items-center">
        <h1 className="steel-title text-5xl md:text-8xl mb-8 leading-tight animate-in fade-in slide-in-from-top-8 duration-1000 fill-mode-both">
          {title}
        </h1>
        <img
          src="/images/logos/ssrl_logo_long-new.png"
          alt="UGA Small Satellite Research Laboratory"
          className="w-[320px] max-w-full md:w-[520px] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both"
        />
        {buttonText && buttonLink && (
          <a
            href={buttonLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 px-6 py-3 text-base md:text-lg rounded-full bg-transparent border-2 border-white text-white font-semibold tracking-wide hover:border-[#ff2d5c] hover:text-[#ff2d5c] hover:[text-shadow:0_0_10px_rgba(255,45,92,0.7)] hover:shadow-[0_0_14px_rgba(255,45,92,0.55),inset_0_0_10px_rgba(255,45,92,0.25)] hover:-translate-y-[1px] transition-all animate-in fade-in slide-in-from-bottom-8 duration-200 fill-mode-both"
          >
            {buttonText}
          </a>
        )}
      </div>
    </section>
  );
}