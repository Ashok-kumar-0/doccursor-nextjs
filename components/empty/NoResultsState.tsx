"use client";

import EmptyState from "./EmptyState";

interface NoResultsStateProps {
  query?: string;
  className?: string;
  suggestions?: string[];
}

export default function NoResultsState({ query, className, suggestions }: NoResultsStateProps) {
  return (
    <EmptyState
      icon="🔍"
      title={query ? `No results for "${query}"` : "No results found"}
      description={query ? "Try different keywords, check your spelling, or adjust your filters." : "Try adjusting your search or filter criteria."}
      educational={suggestions ? `Try searching: ${suggestions.slice(0, 4).join(", ")}` : undefined}
      className={className}
      size="sm"
    />
  );
}
