"use client";

interface SearchShortcutHintProps {
  onClick: () => void;
}

export default function SearchShortcutHint({ onClick }: SearchShortcutHintProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 rounded-xl border border-[#eef2f6] bg-white px-4 py-2.5 text-sm text-[#6b7f94] hover:border-[#d0dbe8] hover:text-[#1a2a3a] transition-all w-full max-w-md shadow-sm"
      aria-label="Open search"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="7" cy="7" r="5" />
        <path d="M11 11l3.5 3.5" />
      </svg>
      <span className="flex-1 text-left">Search doctors, records, reports...</span>
      <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded-md border border-[#d0dbe8] bg-[#f6f8fc] px-1.5 py-0.5 text-[10px] font-medium text-[#6b7f94]">
        <span>⌘</span>K
      </kbd>
    </button>
  );
}
