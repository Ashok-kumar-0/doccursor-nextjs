"use client";

import { faMessage, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { StatusBadge } from "../../doctor-workspace/components/StatusBadge";
import { DashboardEmptyState } from "./DashboardSkeletonStates";
import type { MessagePreview } from "../types";

export function MessagePreviewCard({ messages }: { messages: MessagePreview[] }) {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SectionTitle icon={faMessage} title="Messages preview" description="Recent patient communication requiring quick triage." />
      {messages.length ? (
        <div className="mt-4 space-y-2">
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.22, delay: index * 0.025 }}
              className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 transition hover:bg-white hover:shadow-[0_8px_18px_rgba(15,23,42,0.05)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    {message.unread ? <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#2563EB]" /> : null}
                    {message.patient}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#64748B]">{message.message}</p>
                </div>
                <StatusBadge label={message.priority} tone={message.priority === "Urgent" ? "red" : "slate"} icon={faMessage} pulse={message.priority === "Urgent"} />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-[11px] font-medium text-[#64748B]">{message.time}</span>
                <ActionButton icon={faPaperPlane} variant="ghost" className="px-2 py-1.5">Quick reply</ActionButton>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="mt-4">
          <DashboardEmptyState title="No messages" description="Unread and recent patient messages will appear here." />
        </div>
      )}
    </section>
  );
}