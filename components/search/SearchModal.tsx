"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { SearchSection as SearchSectionType, SearchResult } from "@/types/search";
import { searchAll } from "@/lib/search/searchProvider";
import SearchResults from "./SearchResults";

export interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  placeholder?: string;
}

export default function SearchModal({ isOpen, onClose, onOpen, placeholder }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [sections, setSections] = useState<SearchSectionType[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    "Dr. Sarah Chen",
    "Complete Blood Count",
    "Metformin",
    "Diabetes Management",
    "Annual Physical",
  ]);
  const [isSearching, setIsSearching] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const handleSearch = useCallback((q: string) => {
    setQuery(q);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (q.length < 2) {
      setSections([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);

    debounceRef.current = setTimeout(async () => {
      try {
        const results = await searchAll(q);
        setSections(results);
      } catch {
        setSections([]);
      } finally {
        setIsSearching(false);
      }
    }, 200);
  }, []);

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const handleResultSelect = useCallback(
    (result: SearchResult) => {
      setRecentSearches((prev) => {
        const next = [result.title, ...prev.filter((s) => s !== result.title)];
        return next.slice(0, 5);
      });
      onClose();
      window.location.href = result.url;
    },
    [onClose]
  );

  const handleRecentSelect = useCallback((q: string) => {
    handleSearch(q);
    // Also set the input query directly
  }, [handleSearch]);

  const handleRecentClear = useCallback(() => {
    setRecentSearches([]);
  }, []);

  const handleQuickAccessNavigate = useCallback(
    (url: string) => {
      onClose();
      window.location.href = url;
    },
    [onClose]
  );

  // Reset sections when modal closes
  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      setSections([]);
      setIsSearching(false);
    }
  }, [isOpen]);

  return (
    <SearchResults
      isOpen={isOpen}
      onClose={onClose}
      onOpen={onOpen}
      query={query}
      sections={sections}
      recentSearches={recentSearches}
      onSearch={handleSearch}
      onResultSelect={handleResultSelect}
      onRecentClear={handleRecentClear}
      onRecentSelect={handleRecentSelect}
      onQuickAccessNavigate={handleQuickAccessNavigate}
      placeholder={placeholder}
      isSearching={isSearching}
    />
  );
}
