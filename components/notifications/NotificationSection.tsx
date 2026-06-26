"use client";

import type { NotificationSection as NotificationSectionType, Notification } from "@/types/notifications";
import NotificationCard from "./NotificationCard";

interface NotificationSectionProps {
  section: NotificationSectionType;
  onDismiss?: (id: string) => void;
  onMarkRead?: (id: string) => void;
  onClick?: (notification: Notification) => void;
}

export default function NotificationSection({ section, onDismiss, onMarkRead, onClick }: NotificationSectionProps) {
  if (section.notifications.length === 0) return null;

  return (
    <div>
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm px-4 py-2 border-b border-[#f0f4f9]">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6b7f94]">{section.label}</p>
      </div>
      <div className="divide-y divide-[#f0f4f9]">
        {section.notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
            onDismiss={onDismiss}
            onMarkRead={onMarkRead}
            onClick={onClick}
          />
        ))}
      </div>
    </div>
  );
}
