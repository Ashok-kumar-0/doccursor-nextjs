"use client";

import { useState, useCallback, useEffect } from "react";
import { getUnreadCount } from "@/lib/notifications/notificationProvider";
import NotificationBadge from "./NotificationBadge";
import NotificationPanel from "./NotificationPanel";

interface NotificationCenterProps {
  className?: string;
}

export default function NotificationCenter({ className }: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // Refresh unread count when panel opens/closes
  useEffect(() => {
    setUnreadCount(getUnreadCount());
  }, [isOpen]);

  const handleToggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <>
      <NotificationBadge count={unreadCount} onClick={handleToggle} className={className} />
      <NotificationPanel isOpen={isOpen} onClose={handleClose} />
    </>
  );
}
