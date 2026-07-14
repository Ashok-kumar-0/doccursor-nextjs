"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

interface UseInViewOptions {
  threshold?: number | number[];
  rootMargin?: string;
  once?: boolean;
  triggerOnMount?: boolean;
}

export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: UseInViewOptions = {}
): [RefObject<T | null>, boolean, boolean] {
  const { threshold = 0.15, rootMargin = "0px 0px -10% 0px", once = true, triggerOnMount = false } = options;
  const ref = useRef<T | null>(null) as RefObject<T | null>;
  const [isInView, setIsInView] = useState(triggerOnMount);
  const [hasTriggered, setHasTriggered] = useState(triggerOnMount);

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setIsInView(true);
      setHasTriggered(true);
      return;
    }

    const element = ref.current;
    if (!element) return;

    if (hasTriggered && once) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.isIntersecting;
        setIsInView(inView);
        if (inView) {
          setHasTriggered(true);
          if (once) {
            observer.unobserve(entry.target);
          }
        } else if (!once) {
          // for non-once, keep tracking
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, once, hasTriggered]);

  return [ref, isInView || hasTriggered, hasTriggered];
}
