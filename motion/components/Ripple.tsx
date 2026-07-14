"use client";

import type { HTMLAttributes } from "react";
import { useRipple } from "../hooks/useRipple";

interface RippleProps extends HTMLAttributes<HTMLDivElement> {
  color?: string;
}

export function Ripple({ color = "currentColor", style, className = "", ...rest }: RippleProps) {
  const { ripples, createRipple } = useRipple();

  return (
    <span
      className={`motion-ripple-container block overflow-hidden ${className}`}
      onMouseDown={createRipple as any}
      onTouchStart={createRipple as any}
      style={style}
      {...rest}
    >
      {rest.children}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="motion-ripple"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size, background: color } as any}
        />
      ))}
    </span>
  );
}
