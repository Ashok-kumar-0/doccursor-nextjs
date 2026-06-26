"use client";

import type { SearchSection as SearchSectionType, SearchResult } from "@/types/search";
import SearchResultItem from "./SearchResultItem";

interface SearchSectionProps {
  section: SearchSectionType;
  activeIndex: number;
  startIndex: number;
  onSelect: (result: SearchResult) => void;
}

export default function SearchSection({ section, activeIndex, startIndex, onSelect }: SearchSectionProps) {
  if (section.results.length === 0) return null;

  return (
    <div role="group" aria-labelledby={`section-${section.id}`}>
      <p
        id={`section-${section.id}`}
        className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#6b7f94]"
      >
        {section.label}
      </p>
      <div role="listbox">
        {section.results.map((result, idx) => (
          <SearchResultItem
            key={`${result.type}-${result.id}`}
            result={result}
            isActive={activeIndex === startIndex + idx}
            onSelect={onSelect}
            index={startIndex + idx}
          />
        ))}
      </div>
    </div>
  );
}
