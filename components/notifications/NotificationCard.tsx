"use client";

import type { Notification } from "@/types/notifications";

interface NotificationCardProps {
  notification: Notification;
  onDismiss?: (id: string) => void;
  onMarkRead?: (id: string) => void;
  onClick?: (notification: Notification) => void;
}

const categoryColors: Record<string, string> = {
  appointment: "bg-blue-100 text-blue-700 border-blue-200",
  report: "bg-purple-100 text-purple-700 border-purple-200",
  billing: "bg-emerald-100 text-emerald-700 border-emerald-200",
  message: "bg-rose-100 text-rose-700 border-rose-200",
  treatment: "bg-amber-100 text-amber-700 border-amber-200",
  prescription: "bg-indigo-100 text-indigo-700 border-indigo-200",
  medication: "bg-cyan-100 text-cyan-700 border-cyan-200",
  wellness: "bg-green-100 text-green-700 border-green-200",
  family: "bg-teal-100 text-teal-700 border-teal-200",
  system: "bg-slate-100 text-slate-700 border-slate-200",
};

const priorityLeftBorders: Record<string, string> = {
  urgent: "border-l-rose-500",
  high: "border-l-amber-400",
  normal: "border-l-transparent",
  low: "border-l-transparent",
};

const priorityBgs: Record<string, string> = {
  urgent: "bg-rose-50/40",
  high: "bg-amber-50/20",
  normal: "",
  low: "",
};

export default function NotificationCard({ notification, onDismiss, onMarkRead, onClick }: NotificationCardProps) {
  const hasAction = notification.actionable && notification.action;

  return (
    <div
      className={`group relative border-l-4 rounded-r-xl px-4 py-3 transition-colors ${
        notification.status === "unread" ? "bg-[#fafcff]" : "bg-white"
      } ${priorityLeftBorders[notification.priority]} ${priorityBgs[notification.priority]} hover:bg-[#f6f8fc] cursor-pointer`}
      onClick={() => onClick?.(notification)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter") onClick?.(notification); }}
      aria-label={`${notification.title} — ${notification.description}`}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <span className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl text-base ${
          notification.status === "unread" ? "bg-[#e8f0fe]" : "bg-[#f0f4f9]"
        } transition-colors`}>
          {notification.icon}
        </span>

        <div className="flex-1 min-w-0">
          {/* Title row */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <p className={`text-sm truncate ${
                notification.status === "unread" ? "font-semibold text-[#1a2a3a]" : "font-medium text-[#4a5b6e]"
              }`}>
                {notification.title}
              </p>
              {/* Priority badges */}
              {notification.priority === "urgent" && (
                <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[9px] font-medium text-rose-700 flex-shrink-0">Urgent</span>
              )}
              {notification.priority === "high" && notification.status === "unread" && (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-medium text-amber-700 flex-shrink-0">Important</span>
              )}
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span className="text-[10px] text-[#6b7f94]">{notification.timestamp}</span>
              {notification.status === "unread" && (
                <span className="h-2 w-2 rounded-full bg-[#0b3b5c]" />
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-xs text-[#6b7f94] mt-0.5 line-clamp-2 leading-relaxed">{notification.description}</p>

          {/* Category badge + action */}
          <div className="flex items-center gap-2 mt-2">
            <span className={`rounded-full border px-2 py-0.5 text-[9px] font-medium flex-shrink-0 ${categoryColors[notification.category] || "bg-slate-100 text-slate-700 border-slate-200"}`}>
              {notification.category.charAt(0).toUpperCase() + notification.category.slice(1)}
            </span>

            {hasAction && (
              <a
                href={notification.action!.url}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 rounded-md bg-[#0b3b5c] px-2.5 py-1 text-[10px] font-medium text-white hover:bg-[#0e4a6e] transition-colors shadow-sm"
              >
                {notification.action!.label}
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M3 2l4 3-4 3" />
                </svg>
              </a>
            )}
          </div>
        </div>

        {/* Dismiss / mark read */}
        <div className="flex flex-col gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          {onMarkRead && notification.status === "unread" && (
            <button
              onClick={(e) => { e.stopPropagation(); onMarkRead(notification.id); }}
              className="rounded p-0.5 text-[#6b7f94] hover:text-[#0b3b5c] transition-colors"
              aria-label="Mark as read"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M2 6l3 3 5-5" />
              </svg>
            </button>
          )}
          {onDismiss && (
            <button
              onClick={(e) => { e.stopPropagation(); onDismiss(notification.id); }}
              className="rounded p-0.5 text-[#6b7f94] hover:text-[#1a2a3a] transition-colors"
              aria-label="Dismiss"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M2 2l8 8M10 2L2 10" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
