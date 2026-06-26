"use client";

interface NotificationBadgeProps {
  count: number;
  onClick: () => void;
  className?: string;
}

export default function NotificationBadge({ count, onClick, className = "" }: NotificationBadgeProps) {
  return (
    <button
      onClick={onClick}
      className={`relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#eef2f6] bg-white text-[#4a5b6e] hover:bg-[#f0f4f9] hover:text-[#0b3b5c] transition-all ${className}`}
      aria-label={`Notifications${count > 0 ? ` (${count} unread)` : ""}`}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M9 2a6 6 0 00-6 6v3l-1 2h14l-1-2V8a6 6 0 00-6-6z" />
        <path d="M6.5 14a2.5 2.5 0 005 0" />
      </svg>
      {count > 0 && (
        <span className="absolute -top-1 -right-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white shadow-sm">
          {count > 9 ? "9+" : count}
        </span>
      )}
      {count > 0 && (
        <span className="absolute inset-0 rounded-xl animate-ping bg-[#0b3b5c]/5 pointer-events-none" style={{ animationDuration: "3s" }} />
      )}
    </button>
  );
}
