"use client";

import Link from "next/link";

interface ConversationCardProps {
  id: string;
  name: string;
  specialty: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  online: boolean;
}

export default function ConversationCard({
  id, name, specialty, lastMessage, timestamp, unread, online,
}: ConversationCardProps) {
  const initials = name.split(" ").map((s) => s[0]).join("");
  return (
    <Link
      href={`/patient/messages/${id}`}
      className={`flex items-start gap-3 rounded-xl p-3 transition-all ${
        unread ? "bg-[#f0f7fc] border border-[#d0e4f5]" : "hover:bg-[#fafcff] border border-transparent"
      }`}
    >
      <div className="relative flex-shrink-0">
        <div className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${
          unread ? "bg-[#0b3b5c] text-white" : "bg-[#f0f4f9] text-[#4a5b6e]"
        }`}>
          {initials}
        </div>
        {online && (
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-400" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className={`text-sm truncate ${unread ? "font-semibold text-[#1a2a3a]" : "font-medium text-[#4a5b6e]"}`}>
            {name}
          </p>
          <span className="text-[10px] text-[#6b7f94] flex-shrink-0">{timestamp}</span>
        </div>
        <p className="text-xs text-[#6b7f94]">{specialty}</p>
        <p className={`text-xs mt-0.5 truncate ${unread ? "font-medium text-[#1a2a3a]" : "text-[#6b7f94]"}`}>
          {lastMessage}
        </p>
      </div>
      {unread && (
        <span className="flex-shrink-0 mt-1 h-2 w-2 rounded-full bg-[#0b3b5c]" />
      )}
    </Link>
  );
}
