"use client";

import type { CommandGroup as CommandGroupType, Command } from "@/types/command";
import CommandItem from "./CommandItem";

interface CommandGroupProps {
  group: CommandGroupType;
  activeIndex: number;
  startIndex: number;
  onSelect: (command: Command) => void;
  isRecent?: boolean;
}

export default function CommandGroup({ group, activeIndex, startIndex, onSelect, isRecent }: CommandGroupProps) {
  if (group.commands.length === 0) return null;

  const groupLabel =
    group.label === "Quick Actions" ? "Quick Actions" :
    group.label === "Suggested" ? "Suggested" :
    group.label === "Navigation" ? "Navigation" :
    group.label;

  return (
    <div role="group" aria-labelledby={`cmd-group-${group.id}`}>
      <div className="sticky top-0 z-10 bg-card/95 backdrop-blur-sm px-3 py-2 border-b border-surface-subtle">
        <p
          id={`cmd-group-${group.id}`}
          className="text-[10px] font-semibold uppercase tracking-wider text-text-muted"
        >
          {groupLabel}
          <span className="ml-1.5 font-normal text-border-strong">({group.commands.length})</span>
        </p>
      </div>
      <div role="listbox" className="py-0.5">
        {group.commands.map((command, idx) => (
          <CommandItem
            key={command.id}
            command={command}
            isActive={activeIndex === startIndex + idx}
            onSelect={onSelect}
            index={startIndex + idx}
            isRecent={isRecent}
          />
        ))}
      </div>
    </div>
  );
}
