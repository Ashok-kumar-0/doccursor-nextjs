"use client";

import { getQuickAccess } from "@/lib/search/searchProvider";

interface SearchQuickAccessProps {
  onNavigate: (url: string) => void;
}

export default function SearchQuickAccess({ onNavigate }: SearchQuickAccessProps) {
  const items = getQuickAccess();

  return (
    <div className="px-3 py-3">
      <p className="px-1 pb-2 text-[10px] font-semibold uppercase tracking-wider text-[#6b7f94]">
        Quick Access
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
        {items.map((item) => (
          <button
            key={item.url}
            onClick={() => onNavigate(item.url)}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm text-[#4a5b6e] hover:bg-[#f0f7fc] hover:text-[#0b3b5c] transition-colors group"
          >
            <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md bg-[#f0f4f9] text-xs group-hover:bg-[#e8f0fe] transition-colors">
              {item.icon}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">{item.label}</p>
              <p className="text-[10px] text-[#6b7f94] truncate">{item.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
