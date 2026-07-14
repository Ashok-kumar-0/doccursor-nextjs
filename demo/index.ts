/**
 * Centralized demo data layer
 * All pages/components consume data through props.
 * Backend teams: replace these exports with API responses.
 *
 * Usage:
 *   import { searchAll, getAllNotifications, getAllCommands } from "@/demo";
 *   const results = await searchAll("doctor");
 */

// Search
export {
  searchAll,
  getQuickAccess,
  getEntityIcon,
  getCategoryCounts as getSearchCategoryCounts,
} from "./search";

// Notifications
export {
  getAllNotifications,
  getNotificationsByCategory,
  getGroupedNotifications,
  getUnreadCount,
  markAllAsRead,
  markAsRead,
  getCategoryCounts as getNotificationCategoryCounts,
} from "./notifications";

// Commands
export {
  getAllCommands,
  getCommandsByScope,
  searchCommands,
  getRecentCommands,
  getQuickActionCommands,
  getNavigationCommands,
  getContextualCommands,
  trackCommand,
} from "./commands";

// Re-export types for convenience
export type { SearchResult, SearchSection, SearchEntityType } from "../types/search";
export type { Notification, NotificationSection, NotificationCategory } from "../types/notifications";
export type { Command, CommandGroup } from "../types/command";
