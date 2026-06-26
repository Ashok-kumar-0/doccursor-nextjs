"use client";

import { useState, useCallback, useEffect } from "react";
import { usePathname } from "next/navigation";
import type { Command, CommandGroup as CommandGroupType } from "@/types/command";
import {
  searchCommands,
  getRecentCommands,
  getQuickActionCommands,
  getContextualCommands,
  trackCommand,
} from "@/lib/command/commandProvider";
import CommandSearch from "./CommandSearch";
import CommandGroup from "./CommandGroup";
import CommandEmptyState from "./CommandEmptyState";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
}

export default function CommandPalette({ isOpen, onClose, onOpen }: CommandPaletteProps) {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const [recentCommands] = useState(getRecentCommands);
  const quickActions = getQuickActionCommands();
  const contextualCommands = getContextualCommands(pathname);

  // Build the displayed groups based on query state
  const getDisplayGroups = useCallback((): CommandGroupType[] => {
    if (query.length > 0) {
      return searchCommands(query);
    }

    const groups: CommandGroupType[] = [];

    // Context-aware suggestions for current page
    if (contextualCommands.length > 0) {
      groups.push({ id: "suggested", label: "Suggested", commands: contextualCommands });
    }

    // Recent commands
    if (recentCommands.length > 0) {
      groups.push({ id: "recent", label: "Recent", commands: recentCommands });
    }

    // Quick Actions
    if (quickActions.length > 0) {
      groups.push({ id: "quick-actions", label: "Quick Actions", commands: quickActions });
    }

    // Navigation (starts with all, but limit to avoid overwhelming)
    const navCommands = searchCommands("").find((g) => g.id === "navigation");
    if (navCommands) {
      groups.push(navCommands);
    }

    return groups;
  }, [query, contextualCommands, recentCommands, quickActions]);

  const groups = getDisplayGroups();
  const totalCommands = groups.reduce((sum, g) => sum + g.commands.length, 0);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((prev) => (prev < totalCommands - 1 ? prev + 1 : 0));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : totalCommands - 1));
        break;
      case "Enter": {
        e.preventDefault();
        if (activeIndex >= 0) {
          let idx = 0;
          for (const group of groups) {
            if (idx + group.commands.length > activeIndex) {
              const cmd = group.commands[activeIndex - idx];
              if (cmd) handleSelect(cmd);
              return;
            }
            idx += group.commands.length;
          }
        }
        break;
      }
      case "Escape":
        onClose();
        break;
    }
  };

  const handleSelect = (command: Command) => {
    trackCommand(command.id);
    if (command.url) {
      window.location.href = command.url;
    } else if (command.callback) {
      command.callback();
    }
    onClose();
  };

  useEffect(() => {
    setActiveIndex(-1);
  }, [query]);

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      setActiveIndex(-1);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-start justify-center pt-[8vh] sm:pt-[10vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-lg mx-3 sm:mx-4 bg-white rounded-2xl shadow-2xl border border-[#eef2f6] overflow-hidden">
        {/* Search input */}
        <CommandSearch value={query} onChange={setQuery} onClose={onClose} />

        {/* Results */}
        <div
          className="max-h-[55vh] overflow-y-auto border-t border-[#eef2f6]"
          onKeyDown={handleKeyDown}
          tabIndex={-1}
        >
          {totalCommands > 0 ? (
            (() => {
              let idx = 0;
              return groups.map((group) => {
                const startIdx = idx;
                idx += group.commands.length;
                const isRecent = group.id === "recent";
                return (
                  <CommandGroup
                    key={group.id}
                    group={group}
                    activeIndex={activeIndex}
                    startIndex={startIdx}
                    onSelect={handleSelect}
                    isRecent={isRecent}
                  />
                );
              });
            })()
          ) : (
            <CommandEmptyState query={query} />
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 sm:gap-4 border-t border-[#eef2f6] px-4 py-2.5 text-[10px] text-[#6b7f94]">
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-[#d0dbe8] bg-white px-1 py-0.5 text-[9px] font-medium">↑↓</kbd>
            <span className="hidden sm:inline">Navigate</span>
          </span>
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-[#d0dbe8] bg-white px-1 py-0.5 text-[9px] font-medium">↵</kbd>
            <span className="hidden sm:inline">Execute</span>
          </span>
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-[#d0dbe8] bg-white px-1 py-0.5 text-[9px] font-medium">Esc</kbd>
            <span className="hidden sm:inline">Close</span>
          </span>
          <span className="ml-auto text-[9px] text-[#d0dbe8]">
            {query ? `${totalCommands} command${totalCommands !== 1 ? "s" : ""}` : `${totalCommands} available`}
          </span>
        </div>
      </div>
    </div>
  );
}
