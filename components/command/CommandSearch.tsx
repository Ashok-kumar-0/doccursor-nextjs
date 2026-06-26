"use client";

import { useEffect, useRef } from "react";

interface CommandSearchProps {
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
}

export default function CommandSearch({ value, onChange, onClose }: CommandSearchProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="relative">
      {/* Search icon */}
      <svg
        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b7f94]"
        width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      >
        <path d="M13.5 13.5L17 17" />
        <path d="M8 14A6 6 0 108 2a6 6 0 000 12z" />
      </svg>

      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search or run a command..."
        className="w-full border-0 bg-transparent py-4 pl-11 pr-24 text-base text-[#1a2a3a] placeholder:text-[#6b7f94] focus:outline-none"
        role="combobox"
        aria-expanded="true"
        aria-haspopup="listbox"
        aria-label="Command palette"
      />

      {/* Clear button */}
      {value.length > 0 && (
        <button
          onClick={() => onChange("")}
          className="absolute right-12 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-md text-[#6b7f94] hover:bg-[#f0f4f9] hover:text-[#1a2a3a] transition-colors"
          aria-label="Clear search"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M2 2l8 8M10 2L2 10" />
          </svg>
        </button>
      )}

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute right-3 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-lg text-[#6b7f94] hover:bg-[#f0f4f9] hover:text-[#1a2a3a] transition-colors"
        aria-label="Close command palette"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M3 3l8 8M11 3L3 11" />
        </svg>
      </button>
    </div>
  );
}
