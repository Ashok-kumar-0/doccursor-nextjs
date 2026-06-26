"use client";

import { getCategoryCounts } from "@/lib/search/searchProvider";

interface SearchEmptyStateProps {
  query: string;
  isSearching?: boolean;
}

export default function SearchEmptyState({ query, isSearching }: SearchEmptyStateProps) {
  const categories = getCategoryCounts();

  return (
    <div className="flex flex-col items-center justify-center py-10 px-6 text-center">
      {isSearching ? (
        <>
          <div className="flex items-center gap-1.5 mb-4">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0b3b5c] animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="h-2.5 w-2.5 rounded-full bg-[#0b3b5c] animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="h-2.5 w-2.5 rounded-full bg-[#0b3b5c] animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
          <p className="text-sm font-medium text-[#1a2a3a]">Searching your health data...</p>
        </>
      ) : query.length > 0 ? (
        <>
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f0f4f9]">
            <span className="text-2xl">🔍</span>
          </div>
          <p className="text-sm font-semibold text-[#1a2a3a]">No results for &ldquo;{query}&rdquo;</p>
          <p className="text-xs text-[#6b7f94] mt-1 max-w-xs leading-relaxed">
            Try searching for doctors, appointments, reports, prescriptions, treatments, or family members. Check your spelling or use different keywords.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-1.5">
            {categories.slice(0, 6).map((cat) => (
              <span key={cat.label} className="inline-flex items-center gap-1 rounded-full bg-[#f0f4f9] px-2.5 py-1 text-[10px] font-medium text-[#6b7f94]">
                {cat.icon}
                {cat.label}
              </span>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
