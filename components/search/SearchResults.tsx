"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import type { SearchSection as SearchSectionType, SearchResult } from "@/types/search";
import SearchInput from "./SearchInput";
import SearchSection from "./SearchSection";
import SearchEmptyState from "./SearchEmptyState";
import SearchRecentSection from "./SearchRecentSection";
import SearchQuickAccess from "./SearchQuickAccess";
import SearchResultsCount from "./SearchResultsCount";

interface SearchResultsProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  query: string;
  sections: SearchSectionType[];
  recentSearches: string[];
  onSearch: (query: string) => void;
  onResultSelect: (result: SearchResult) => void;
  onRecentClear: () => void;
  onRecentSelect: (query: string) => void;
  onQuickAccessNavigate: (url: string) => void;
  placeholder?: string;
  isSearching?: boolean;
}

export default function SearchResults({
  isOpen,
  onClose,
  onOpen,
  query,
  sections,
  recentSearches,
  onSearch,
  onResultSelect,
  onRecentClear,
  onRecentSelect,
  onQuickAccessNavigate,
  placeholder,
  isSearching,
}: SearchResultsProps) {
  const [activeIndex, setActiveIndex] = useState(-1);
  const listRef = useRef<HTMLDivElement>(null);

  const totalResults = sections.reduce((sum, s) => sum + s.results.length, 0);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const total = totalResults;
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setActiveIndex((prev) => (prev < total - 1 ? prev + 1 : 0));
          break;
        case "ArrowUp":
          e.preventDefault();
          setActiveIndex((prev) => (prev > 0 ? prev - 1 : total - 1));
          break;
        case "Enter": {
          e.preventDefault();
          if (activeIndex >= 0) {
            let idx = 0;
            for (const section of sections) {
              if (idx + section.results.length > activeIndex) {
                const result = section.results[activeIndex - idx];
                if (result) onResultSelect(result);
                return;
              }
              idx += section.results.length;
            }
          }
          break;
        }
        case "Escape":
          onClose();
          break;
      }
    },
    [totalResults, activeIndex, sections, onResultSelect, onClose]
  );

  useEffect(() => {
    setActiveIndex(-1);
  }, [query]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else onOpen();
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [isOpen, onClose, onOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[8vh] sm:pt-[10vh]" role="dialog" aria-modal="true" aria-label="Search">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-xl mx-3 sm:mx-4 bg-white rounded-2xl shadow-2xl border border-[#eef2f6] overflow-hidden">
        {/* Search Input */}
        <SearchInput
          value={query}
          onChange={onSearch}
          onClose={onClose}
          placeholder={placeholder}
        />

        {/* Results area */}
        <div
          ref={listRef}
          className="max-h-[55vh] overflow-y-auto border-t border-[#eef2f6]"
          onKeyDown={handleKeyDown}
          tabIndex={-1}
        >
          {/* Empty query state — show recent + quick access */}
          {query.length === 0 && (
            <>
              <SearchRecentSection
                recentSearches={recentSearches}
                onSelect={onRecentSelect}
                onClear={onRecentClear}
              />
              <div className="border-t border-[#f0f4f9] mx-3" />
              <SearchQuickAccess onNavigate={onQuickAccessNavigate} />
            </>
          )}

          {/* Active search results */}
          {query.length > 0 && (
            <>
              {totalResults > 0 && (
                <SearchResultsCount total={totalResults} sections={sections.length} />
              )}

              {totalResults > 0 ? (
                (() => {
                  let idx = 0;
                  return sections.map((section) => {
                    const startIdx = idx;
                    idx += section.results.length;
                    return (
                      <SearchSection
                        key={section.id}
                        section={section}
                        activeIndex={activeIndex}
                        startIndex={startIdx}
                        onSelect={onResultSelect}
                      />
                    );
                  });
                })()
              ) : (
                <SearchEmptyState query={query} isSearching={isSearching} />
              )}
            </>
          )}
        </div>

        {/* Footer hints */}
        <div className="flex items-center gap-3 sm:gap-4 border-t border-[#eef2f6] px-4 py-2.5 text-[10px] text-[#6b7f94]">
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-[#d0dbe8] bg-white px-1 py-0.5 text-[9px] font-medium">↑↓</kbd>
            <span className="hidden sm:inline">Navigate</span>
          </span>
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-[#d0dbe8] bg-white px-1 py-0.5 text-[9px] font-medium">↵</kbd>
            <span className="hidden sm:inline">Open</span>
          </span>
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-[#d0dbe8] bg-white px-1 py-0.5 text-[9px] font-medium">Esc</kbd>
            <span className="hidden sm:inline">Close</span>
          </span>
          <span className="ml-auto text-[9px] text-[#d0dbe8]">
            Search across {sections.length > 0 ? `${sections.length} categories` : "all health data"}
          </span>
        </div>
      </div>
    </div>
  );
}
