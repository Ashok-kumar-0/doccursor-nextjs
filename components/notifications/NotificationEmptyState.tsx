"use client";

interface NotificationEmptyStateProps {
  filter?: string;
}

export default function NotificationEmptyState({ filter }: NotificationEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f0f4f9]">
        <span className="text-3xl">🔔</span>
      </div>
      <p className="text-base font-semibold text-[#1a2a3a]">
        {filter && filter !== "all" ? `No ${filter} notifications` : "You're all caught up"}
      </p>
      <p className="text-sm text-[#6b7f94] mt-1.5 max-w-xs leading-relaxed">
        {filter && filter !== "all"
          ? `New ${filter} updates will appear here.`
          : "New healthcare updates, reminders, and messages will appear here."}
      </p>
    </div>
  );
}
