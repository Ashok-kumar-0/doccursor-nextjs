"use client";

import type { SearchResult } from "@/types/search";
import SearchCategoryBadge from "./SearchCategoryBadge";

interface SearchResultItemProps {
  result: SearchResult;
  isActive: boolean;
  onSelect: (result: SearchResult) => void;
  index: number;
}

export default function SearchResultItem({ result, isActive, onSelect, index }: SearchResultItemProps) {
  const meta = result.metadata as Record<string, unknown> | undefined;

  return (
    <button
      onClick={() => onSelect(result)}
      onMouseEnter={() => {}}
      role="option"
      aria-selected={isActive}
      id={`search-result-${index}`}
      className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
        isActive ? "bg-[#f0f7fc]" : "hover:bg-[#fafcff]"
      }`}
    >
      {/* Type-specific icon container */}
      <span className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl text-base ${
        isActive ? "bg-[#e8f0fe]" : "bg-[#f0f4f9]"
      } transition-colors`}>
        {result.icon}
      </span>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className={`text-sm font-semibold truncate ${isActive ? "text-[#0b3b5c]" : "text-[#1a2a3a]"}`}>
            {result.title}
          </p>
          {/* Status indicators for specific types */}
          {meta?.status === "overdue" && (
            <span className="rounded-full bg-rose-100 px-1.5 py-0.5 text-[9px] font-medium text-rose-700 flex-shrink-0">Overdue</span>
          )}
          {meta?.status === "active" && (
            <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[9px] font-medium text-emerald-700 flex-shrink-0">Active</span>
          )}
          {meta?.unread === true && (
            <span className="h-1.5 w-1.5 rounded-full bg-[#0b3b5c] flex-shrink-0" />
          )}
        </div>
        <p className="text-xs text-[#6b7f94] truncate">{result.subtitle}</p>
        {result.description && (
          <p className="text-[10px] text-[#6b7f94] mt-0.5 line-clamp-1">{result.description}</p>
        )}
        <div className="flex items-center gap-2 mt-1">
          <SearchCategoryBadge type={result.type} />
          {result.timestamp && (
            <span className="text-[10px] text-[#6b7f94]">{result.timestamp}</span>
          )}
        </div>
      </div>

      {/* Progress indicator for treatments */}
      {meta?.progress !== undefined && (
        <div className="flex flex-col items-center gap-1 flex-shrink-0">
          <div className="relative h-8 w-8">
            <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 32 32">
              <circle cx="16" cy="16" r="13" fill="none" stroke="#eef2f6" strokeWidth="3" />
              <circle
                cx="16" cy="16" r="13"
                fill="none" stroke="#0b3b5c" strokeWidth="3"
                strokeDasharray={2 * Math.PI * 13}
                strokeDashoffset={2 * Math.PI * 13 * (1 - (meta.progress as number) / 100)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[9px] font-bold text-[#0b3b5c]">{meta.progress as number}%</span>
            </div>
          </div>
        </div>
      )}

      {/* Timestamp on right when no progress */}
      {meta?.progress === undefined && result.timestamp && (
        <span className="text-[10px] text-[#6b7f94] flex-shrink-0 mt-1">{result.timestamp}</span>
      )}
    </button>
  );
}
