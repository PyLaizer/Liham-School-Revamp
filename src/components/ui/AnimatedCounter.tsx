"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  target,
  suffix = "",
  duration = 1.1,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (!isInView || prefersReducedMotion !== false) return;

    const controls = animate(0, target, {
      duration,
      ease: [0.2, 0, 0, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, prefersReducedMotion, target, duration]);

  const shownValue = prefersReducedMotion !== false ? target : displayValue;

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {shownValue}
      {suffix}
    </span>
  );
}
