"use client";

import { useId } from "react";

interface InfiniteMarqueeProps {
  text: string;
  speed?: number;
  className?: string;
}

export default function InfiniteMarquee({
  text,
  speed = 20,
  className = "",
}: InfiniteMarqueeProps) {
  const uid = useId();
  const animName = `marquee-${uid.replace(/[:\s]/g, "")}`;

  return (
    <div className={`group overflow-hidden whitespace-nowrap ${className}`}>
      <div
        className="marquee-track inline-flex"
        style={{ animationName: animName }}
      >
        <span className="inline-block px-4 text-6xl md:text-8xl font-hijack text-brand-red tracking-[0.08em] uppercase leading-none">
          {text}
        </span>
        <span className="inline-block px-4 text-6xl md:text-8xl font-hijack text-brand-red tracking-[0.08em] uppercase leading-none">
          {text}
        </span>
      </div>

      <style>{`
        @keyframes ${animName} {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: ${animName} ${speed}s linear infinite;
        }
        .group:hover .marquee-track {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
