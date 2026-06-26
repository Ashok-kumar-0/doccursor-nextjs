import type { SearchEntityType } from "./search";

export type CommandScope = "global" | "patient" | "settings" | "billing" | "wellness";

export type CommandAction = "navigate" | "create" | "search" | "action" | "ai";

export interface Command {
  id: string;
  label: string;
  description: string;
  icon: string;
  shortcut?: string;
  scope: CommandScope;
  action: CommandAction;
  entityType?: SearchEntityType;
  url?: string;
  keywords: string[];
  callback?: () => void;
  group: string;
}

export interface CommandGroup {
  id: string;
  label: string;
  commands: Command[];
}

export interface CommandPaletteState {
  isOpen: boolean;
  query: string;
  activeIndex: number;
  selectedGroup: string | null;
}

export interface CommandRegistry {
  register: (command: Command) => void;
  registerMany: (commands: Command[]) => void;
  getByScope: (scope: CommandScope) => Command[];
  search: (query: string) => CommandGroup[];
  getAll: () => Command[];
}
