"use client";

interface SearchResultsCountProps {
  total: number;
  sections: number;
}

export default function SearchResultsCount({ total, sections }: SearchResultsCountProps) {
  if (total === 0) return null;

  return (
    <p className="px-4 pb-1 pt-2 text-[10px] text-[#6b7f94]">
      {total} result{total !== 1 ? "s" : ""} in {sections} categor{sections !== 1 ? "ies" : "y"}
    </p>
  );
}
