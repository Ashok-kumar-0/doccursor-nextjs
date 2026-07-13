"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faShieldHeart } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { QuickActionsBar } from "./QuickActionsBar";
import { MessageBubble } from "./MessageBubble";
import { CommunicationEmptyState } from "./EmptyStates";
import type { Conversation, Message } from "../types";

export function ChatWorkspace({
  conversation,
  messages,
  onSendMessage,
  onVideo,
  onVoice,
  onWorkspace,
}: {
  conversation: Conversation | null;
  messages: Message[];
  onSendMessage: (content: string) => void;
  onVideo: () => void;
  onVoice: () => void;
  onWorkspace: () => void;
}) {
  const [draft, setDraft] = useState("");

  const send = () => {
    if (!draft.trim()) return;
    onSendMessage(draft.trim());
    setDraft("");
  };

  return (
    <section className="flex min-h-[720px] flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      {conversation ? (
        <>
          <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <img
                src={conversation.patientPhoto}
                alt=""
                className="h-14 w-14 rounded-xl object-cover ring-1 ring-[#E2E8F0]"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#0F172A]">
                  {conversation.patientName}
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  <FontAwesomeIcon
                    icon={faShieldHeart}
                    className="mr-1 h-3 w-3 text-[#2563EB]"
                  />
                  {conversation.riskLevel} -{" "}
                  {conversation.conditions.slice(0, 2).join(", ")}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-[#22C55E]/10 px-2 py-1 text-[11px] font-semibold text-[#15803D] ring-1 ring-[#22C55E]/20">
              Portal active
            </span>
          </div>
          <QuickActionsBar
            onVideo={onVideo}
            onVoice={onVoice}
            onWorkspace={onWorkspace}
          />
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-[#F8FAFC] p-4">
            <AnimatePresence initial={false}>
              {messages.length ? (
                messages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))
              ) : (
                <CommunicationEmptyState
                  title="No messages"
                  description="Start the conversation with a clinical update or quick action."
                />
              )}
            </AnimatePresence>
          </div>
          <div className="border-t border-[#E2E8F0] bg-white p-3">
            <div className="flex items-end gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2 focus-within:border-[#2563EB] focus-within:ring-4 focus-within:ring-[#2563EB]/10">
              <textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    send();
                  }
                }}
                placeholder="Write a patient-safe message..."
                className="min-h-12 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-slate-400"
              />
              <motion.button
                type="button"
                onClick={send}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-[0_8px_20px_rgba(37,99,235,0.2)]"
              >
                <FontAwesomeIcon icon={faPaperPlane} className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </>
      ) : (
        <div className="p-4">
          <CommunicationEmptyState
            title="No conversation selected"
            description="Select a conversation to review history and patient context."
          />
        </div>
      )}
    </section>
  );
}
