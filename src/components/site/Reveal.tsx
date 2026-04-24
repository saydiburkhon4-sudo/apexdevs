"use client";

import { createElement, useEffect, useRef, type PropsWithChildren } from "react";

type Props = PropsWithChildren<{
  as?: "div" | "section" | "p" | "h1" | "h2" | "h3" | "form";
  delay?: 0 | 1 | 2 | 3;
  className?: string;
}>;

export function Reveal({ as = "div", delay = 0, className, children }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const delayClass = delay ? ` reveal-delay-${delay}` : "";
  const cls = `reveal${delayClass}${className ? " " + className : ""}`;

  return createElement(as, { ref, className: cls }, children);
}
