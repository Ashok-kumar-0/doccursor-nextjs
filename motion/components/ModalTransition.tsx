"use client";

import { useEffect, useState, type ReactNode, type HTMLAttributes } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { durations, easings } from "../tokens";

interface ModalTransitionProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children: ReactNode;
  show: boolean;
  onExited?: () => void;
  className?: string;
  backdrop?: boolean;
}

export function ModalTransition({ children, show, onExited, className = "", backdrop = true, ...rest }: ModalTransitionProps) {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(show);

  useEffect(() => {
    if (show) {
      setMounted(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
    } else {
      setVisible(false);
      const timer = setTimeout(() => {
        setMounted(false);
        onExited?.();
      }, prefersReduced ? 0 : durations.slow);
      return () => clearTimeout(timer);
    }
  }, [show, onExited, prefersReduced]);

  if (!mounted && !show) return null;

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center ${className}`} {...rest}>
      {backdrop && (
        <div
          className="absolute inset-0 bg-overlay backdrop-blur-sm"
          style={{
            opacity: visible ? 1 : 0,
            transition: `opacity ${durations.normal}ms ${easings.standard}`,
          }}
          onClick={rest.onClick as any}
        />
      )}
      <div
        className="relative motion-gpu"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translate3d(0, 0, 0) scale(1)" : "translate3d(0, 8px, 0) scale(0.98)",
          transition: `opacity ${durations.slow}ms ${easings.out}, transform ${durations.slow}ms ${easings.out}`,
          willChange: "transform, opacity",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function BottomSheetTransition({ children, show, onClose, className = "" }: { children: ReactNode; show: boolean; onClose?: () => void; className?: string }) {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(show);

  useEffect(() => {
    if (show) {
      setMounted(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
    } else {
      setVisible(false);
      const t = setTimeout(() => setMounted(false), prefersReduced ? 0 : durations.slow);
      return () => clearTimeout(t);
    }
  }, [show, prefersReduced]);

  if (!mounted && !show) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center">
      <div
        className="absolute inset-0 bg-overlay backdrop-blur-sm"
        style={{
          opacity: visible ? 1 : 0,
          transition: `opacity ${durations.normal}ms ${easings.standard}`,
        }}
        onClick={onClose}
      />
      <div
        className={`relative w-full max-w-lg rounded-t-3xl bg-card shadow-modal motion-gpu ${className}`}
        style={{
          transform: visible ? "translate3d(0, 0, 0)" : "translate3d(0, 100%, 0)",
          transition: `transform ${durations.slow}ms ${easings.out}`,
          willChange: "transform",
        }}
      >
        <div className="mx-auto mt-3 h-1.5 w-10 rounded-full bg-border" />
        {children}
      </div>
    </div>
  );
}

export function ToastTransition({ children, show, className = "" }: { children: ReactNode; show: boolean; className?: string }) {
  const [visible, setVisible] = useState(show);

  useEffect(() => {
    if (show) requestAnimationFrame(() => setVisible(true));
    else setVisible(false);
  }, [show]);

  if (!show && !visible) return null;

  return (
    <div
      className={`motion-gpu ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate3d(0, 0, 0) scale(1)" : "translate3d(0, 12px, 0) scale(0.98)",
        transition: `opacity ${durations.normal}ms ${easings.out}, transform ${durations.normal}ms ${easings.out}`,
      }}
    >
      {children}
    </div>
  );
}

export function DrawerTransition({ children, show, direction = "left", className = "" }: { children: ReactNode; show: boolean; direction?: "left" | "right"; className?: string }) {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(show);

  useEffect(() => {
    if (show) {
      setMounted(true);
      requestAnimationFrame(() => setVisible(true));
    } else {
      setVisible(false);
      const t = setTimeout(() => setMounted(false), prefersReduced ? 0 : durations.slow);
      return () => clearTimeout(t);
    }
  }, [show, prefersReduced]);

  if (!mounted && !show) return null;

  const hidden = direction === "left" ? "translate3d(-100%, 0, 0)" : "translate3d(100%, 0, 0)";

  return (
    <div
      className={`motion-gpu ${className}`}
      style={{
        transform: visible ? "translate3d(0, 0, 0)" : hidden,
        transition: `transform ${durations.slow}ms ${easings.out}`,
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}
