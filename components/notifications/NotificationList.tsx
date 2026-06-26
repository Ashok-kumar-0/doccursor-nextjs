"use client";

import type { Notification, NotificationSection as NotificationSectionType } from "@/types/notifications";
import NotificationSection from "./NotificationSection";
import NotificationEmptyState from "./NotificationEmptyState";

interface NotificationListProps {
  sections: NotificationSectionType[];
  onDismiss?: (id: string) => void;
  onMarkRead?: (id: string) => void;
  onClick?: (notification: Notification) => void;
  filter?: string;
}

export default function NotificationList({ sections, onDismiss, onMarkRead, onClick, filter }: NotificationListProps) {
  const total = sections.reduce((sum, s) => sum + s.notifications.length, 0);

  if (total === 0) {
    return <NotificationEmptyState filter={filter} />;
  }

  return (
    <div className="divide-y divide-[#eef2f6]">
      {sections.map((section) => (
        <NotificationSection
          key={section.id}
          section={section}
          onDismiss={onDismiss}
          onMarkRead={onMarkRead}
          onClick={onClick}
        />
      ))}
    </div>
  );
}
