"use client";

interface CommandEmptyStateProps {
  query: string;
}

export default function CommandEmptyState({ query }: CommandEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-14 px-6 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-subtle">
        <span className="text-2xl">⚡</span>
      </div>
      <p className="text-sm font-semibold text-text-primary">
        {query ? `No commands for "${query}"` : "Run a command"}
      </p>
      <p className="text-xs text-text-muted mt-1.5 max-w-xs leading-relaxed">
        {query
          ? "Try searching for a page, action, or healthcare task. Check your spelling or use different keywords."
          : "Type to search for commands, navigate to any page, or perform healthcare actions quickly."}
      </p>
      {!query && (
        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          <span className="rounded-full bg-surface-subtle px-2.5 py-1 text-[10px] font-medium text-text-muted">Go to Dashboard</span>
          <span className="rounded-full bg-surface-subtle px-2.5 py-1 text-[10px] font-medium text-text-muted">Book Appointment</span>
          <span className="rounded-full bg-surface-subtle px-2.5 py-1 text-[10px] font-medium text-text-muted">Upload Report</span>
          <span className="rounded-full bg-surface-subtle px-2.5 py-1 text-[10px] font-medium text-text-muted">Send Message</span>
        </div>
      )}
    </div>
  );
}
