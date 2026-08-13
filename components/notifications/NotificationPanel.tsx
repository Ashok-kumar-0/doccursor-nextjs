"use client";

import { useState, useCallback } from "react";
import type { Notification, NotificationCategory } from "@/types/notifications";
import {
  getAllNotifications,
  getGroupedNotifications,
  markAllAsRead,
  markAsRead,
} from "@/lib/notifications/notificationProvider";
import NotificationList from "./NotificationList";

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

type FilterValue = NotificationCategory | "all" | "unread";

const categories: { label: string; value: FilterValue }[] = [
  { label: "All", value: "all" },
  { label: "Unread", value: "unread" },
  { label: "Appointments", value: "appointment" },
  { label: "Reports", value: "report" },
  { label: "Messages", value: "message" },
  { label: "Billing", value: "billing" },
  { label: "Treatments", value: "treatment" },
  { label: "Prescriptions", value: "prescription" },
];

export default function NotificationPanel({
  isOpen,
  onClose,
}: NotificationPanelProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [notifications, setNotifications] = useState(getAllNotifications);
  const [refreshKey, setRefreshKey] = useState(0);

  const unreadCount = notifications.filter((n) => n.status === "unread").length;

  const filtered =
    activeFilter === "all"
      ? notifications
      : activeFilter === "unread"
        ? notifications.filter((n) => n.status === "unread")
        : notifications.filter((n) => n.category === activeFilter);

  const groupedSections = getGroupedNotifications(filtered);

  const handleDismiss = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const handleMarkRead = useCallback((id: string) => {
    markAsRead(id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, status: "read" as const } : n)),
    );
  }, []);

  const handleMarkAllRead = useCallback(() => {
    markAllAsRead();
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, status: "read" as const })),
    );
  }, []);

  const handleClick = useCallback(
    (notification: Notification) => {
      if (notification.status === "unread") {
        handleMarkRead(notification.id);
      }
      if (notification.relatedUrl) {
        window.location.href = notification.relatedUrl;
      }
      onClose();
    },
    [handleMarkRead, onClose],
  );

  if (!isOpen) return null;

  return (
    <div
      className="
    fixed inset-0 z-[90]
    flex items-start justify-end
    sm:pt-[72px]
    md:pt-[72px]
  "
      role="dialog"
      aria-modal="true"
      aria-label="Notifications"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/20 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className="
    relative
    flex flex-col
    overflow-hidden
    bg-white
    shadow-2xl

    w-full
    h-[calc(100dvh-64px)]

    sm:w-[calc(100%-32px)]
    sm:max-w-[600px]
    sm:h-auto
    sm:max-h-[calc(100dvh-96px)]
    sm:mr-4
    sm:rounded-2xl
    sm:border
    sm:border-[#eef2f6]

    md:w-[420px]
    md:max-w-[420px]
    md:max-h-[calc(100dvh-96px)]

    lg:w-[440px]
    lg:max-w-[440px]
  "
      >
        {/* Header */}
        <div
          className="
  flex items-start justify-between
  gap-3
  px-4 sm:px-5
  py-3.5
  border-b border-[#eef2f6]
"
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-semibold text-[#1a2a3a]">
                Notifications
              </h2>

              {unreadCount > 0 && (
                <span
                  className="
          rounded-full
          bg-[#0b3b5c]
          px-2 py-0.5
          text-[10px]
          font-medium
          text-white
          whitespace-nowrap
        "
                >
                  {unreadCount} new
                </span>
              )}
            </div>

            <p className="mt-0.5 text-[10px] text-[#6b7f94]">
              {activeFilter === "unread"
                ? `${unreadCount} unread notifications`
                : `${filtered.length} notification${filtered.length !== 1 ? "s" : ""}`}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllRead}
                className="
          hidden sm:inline-flex
          rounded-lg
          px-2.5 py-1.5
          text-[10px]
          font-medium
          text-[#0b3b5c]
          hover:bg-[#f0f7fc]
          transition-colors
          whitespace-nowrap
        "
              >
                Mark all read
              </button>
            )}

            <button
              onClick={onClose}
              className="
        flex h-8 w-8
        shrink-0
        items-center justify-center
        rounded-lg
        text-[#6b7f94]
        hover:bg-[#f0f4f9]
        transition-colors
      "
              aria-label="Close"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M2 2l10 10M12 2L2 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Filter tabs — scrollable */}
        <div className="flex gap-1.5 overflow-x-auto px-4 sm:px-5 py-2.5 border-b border-[#eef2f6] scrollbar-none">
          {categories.map((cat) => {
            const isActive = activeFilter === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setActiveFilter(cat.value)}
                className={`rounded-full whitespace-nowrap px-3 py-1 text-[10px] font-medium transition-all flex-shrink-0 ${
                  isActive
                    ? "bg-[#0b3b5c] text-white shadow-sm"
                    : "bg-[#f0f4f9] text-[#4a5b6e] hover:bg-[#e8f0fe]"
                }`}
              >
                {cat.label}
                {cat.value !== "all" && cat.value !== "unread" && (
                  <span
                    className={`ml-1 ${isActive ? "text-white/70" : "text-[#6b7f94]"}`}
                  >
                    (
                    {
                      notifications.filter((n) => n.category === cat.value)
                        .length
                    }
                    )
                  </span>
                )}
                {cat.value === "unread" && unreadCount > 0 && (
                  <span
                    className={`ml-1 ${isActive ? "text-white/70" : "text-[#6b7f94]"}`}
                  >
                    ({unreadCount})
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* List with grouped sections */}
        <div className="flex-1 overflow-y-auto" key={refreshKey}>
          <NotificationList
            sections={groupedSections}
            onDismiss={handleDismiss}
            onMarkRead={handleMarkRead}
            onClick={handleClick}
            filter={activeFilter}
          />
        </div>

        {/* Footer */}
        <div className="border-t border-[#eef2f6] px-4 sm:px-5 py-2.5 flex items-center justify-between">
          <span className="text-[10px] text-[#6b7f94]">
            {unreadCount > 0 ? `${unreadCount} unread` : "All caught up"}
          </span>
          <a
            href="/patient/settings"
            className="text-[10px] font-medium text-[#0b3b5c] hover:underline transition-colors"
          >
            Notification settings
          </a>
        </div>
      </div>
    </div>
  );
}
