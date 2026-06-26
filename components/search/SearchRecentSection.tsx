"use client";

interface SearchRecentSectionProps {
  recentSearches: string[];
  onSelect: (query: string) => void;
  onClear: () => void;
}

export default function SearchRecentSection({ recentSearches, onSelect, onClear }: SearchRecentSectionProps) {
  if (recentSearches.length === 0) return null;

  return (
    <div className="px-3 pb-2">
      <div className="flex items-center justify-between px-1 py-2">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6b7f94]">Recent Searches</p>
        <button onClick={onClear} className="text-[10px] font-medium text-[#0b3b5c] hover:underline transition-colors">Clear all</button>
      </div>
      <div className="space-y-0.5">
        {recentSearches.map((query) => (
          <button
            key={query}
            onClick={() => onSelect(query)}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#4a5b6e] hover:bg-[#f0f4f9] transition-colors group"
          >
            <svg className="flex-shrink-0 text-[#6b7f94]" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="7" cy="7" r="5.5" />
              <path d="M7 4v3.5l2 1.5" />
            </svg>
            <span className="flex-1 text-left">{query}</span>
            <span className="text-[10px] text-[#6b7f94] opacity-0 group-hover:opacity-100 transition-opacity">Search</span>
          </button>
        ))}
      </div>
    </div>
  );
}
