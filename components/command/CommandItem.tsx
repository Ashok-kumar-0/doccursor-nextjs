"use client";

import type { Command } from "@/types/command";

interface CommandItemProps {
  command: Command;
  isActive: boolean;
  onSelect: (command: Command) => void;
  index: number;
  isRecent?: boolean;
}

export default function CommandItem({ command, isActive, onSelect, index, isRecent }: CommandItemProps) {
  const actionLabels: Record<string, string> = {
    navigate: "Navigate",
    create: "Create",
    search: "Search",
    action: "Action",
    ai: "AI",
  };

  return (
    <button
      onClick={() => onSelect(command)}
      role="option"
      aria-selected={isActive}
      id={`command-${command.id}`}
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
        isActive ? "bg-surface-active" : "hover:bg-card-muted"
      }`}
    >
      {/* Icon */}
      <span className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl text-base transition-colors ${
        isActive ? "bg-surface-hover" : "bg-surface-subtle"
      }`}>
        {command.icon}
      </span>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className={`text-sm font-semibold truncate ${isActive ? "text-primary" : "text-text-primary"}`}>
            {command.label}
          </p>
          {/* Action type badge */}
          <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-medium uppercase tracking-wider flex-shrink-0 ${
            command.action === "create"
              ? "bg-emerald-100 text-emerald-700"
              : command.action === "ai"
              ? "bg-purple-100 text-purple-700"
              : "bg-slate-100 text-slate-600"
          }`}>
            {actionLabels[command.action] || command.action}
          </span>
          {isRecent && (
            <span className="text-[9px] text-text-muted flex-shrink-0">Recent</span>
          )}
        </div>
        <p className="text-xs text-text-muted truncate">{command.description}</p>
      </div>

      {/* Shortcut */}
      {command.shortcut && (
        <kbd className="hidden sm:inline-flex items-center rounded-md border border-border-strong bg-background px-1.5 py-0.5 text-[10px] font-medium text-text-muted flex-shrink-0">
          {command.shortcut}
        </kbd>
      )}
    </button>
  );
}
