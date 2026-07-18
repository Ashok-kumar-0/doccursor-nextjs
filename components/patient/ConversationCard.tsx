"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

interface ConversationCardProps {
  conversation: any;
  id: string;
  name: string;
  doctor_name: string;
  doctor_specialization: string;
  doctor_photo: string;
  specialty: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  online: boolean;
}

export default function ConversationCard({
  conversation,
  id,
  doctor_specialization,
  doctor_photo,
  doctor_name,
  name,
  specialty,
  lastMessage,
  timestamp,
  unread,
  online,
}: ConversationCardProps) {
  const router = useRouter();
  const initials = doctor_name
    .split(" ")
    .map((s) => s[0])
    .join("");

  const openConversation = () => {
    sessionStorage.setItem(
      "selectedConversation",
      JSON.stringify(conversation),
    );

    router.push(`/patient/messages/${id}`);
  };
  return (
    <div
      onClick={openConversation}
      className={`cursor-pointer flex items-start gap-3 rounded-xl p-3 transition-all ${
        unread
          ? "bg-surface-active border border-border-soft-blue"
          : "hover:bg-card-muted border border-transparent"
      }`}
    >
      <div className="relative flex-shrink-0">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${
            unread
              ? "bg-primary text-on-primary"
              : "bg-surface-subtle text-text-secondary"
          }`}
        >
          {initials}
        </div>
        {online && (
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card bg-emerald-400" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p
            className={`text-sm truncate ${unread ? "font-semibold text-text-primary" : "font-medium text-text-secondary"}`}
          >
            {doctor_name}
          </p>
          <span className="text-[10px] text-text-muted flex-shrink-0">
            {timestamp}
          </span>
        </div>
        <p className="text-xs text-text-muted">{doctor_specialization}</p>
        <p
          className={`text-xs mt-0.5 truncate ${unread ? "font-medium text-text-primary" : "text-text-muted"}`}
        >
          {lastMessage}
        </p>
      </div>
      {unread && (
        <span className="flex-shrink-0 mt-1 h-2 w-2 rounded-full bg-primary" />
      )}
    </div>
  );
}
