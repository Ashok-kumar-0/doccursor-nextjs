"use client";

interface CommandEmptyStateProps {
  query: string;
}

export default function CommandEmptyState({ query }: CommandEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-14 px-6 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f0f4f9]">
        <span className="text-2xl">⚡</span>
      </div>
      <p className="text-sm font-semibold text-[#1a2a3a]">
        {query ? `No commands for "${query}"` : "Run a command"}
      </p>
      <p className="text-xs text-[#6b7f94] mt-1.5 max-w-xs leading-relaxed">
        {query
          ? "Try searching for a page, action, or healthcare task. Check your spelling or use different keywords."
          : "Type to search for commands, navigate to any page, or perform healthcare actions quickly."}
      </p>
      {!query && (
        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          <span className="rounded-full bg-[#f0f4f9] px-2.5 py-1 text-[10px] font-medium text-[#6b7f94]">Go to Dashboard</span>
          <span className="rounded-full bg-[#f0f4f9] px-2.5 py-1 text-[10px] font-medium text-[#6b7f94]">Book Appointment</span>
          <span className="rounded-full bg-[#f0f4f9] px-2.5 py-1 text-[10px] font-medium text-[#6b7f94]">Upload Report</span>
          <span className="rounded-full bg-[#f0f4f9] px-2.5 py-1 text-[10px] font-medium text-[#6b7f94]">Send Message</span>
        </div>
      )}
    </div>
  );
}
