"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faComments, faMessage, faPhone, faStethoscope, faTriangleExclamation, faVideo } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { ActionButton } from "../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../doctor-workspace/components/SectionTitle";
import { ChatWorkspace } from "./components/ChatWorkspace";
import { CommunicationTimeline } from "./components/CommunicationTimeline";
import { ContextSkeleton, InboxSkeleton, MessagesSkeleton } from "./components/SkeletonStates";
import { ConversationList } from "./components/ConversationList";
import { FilterDrawer } from "./components/FilterDrawer";
import { PatientContextPanel } from "./components/PatientContextPanel";
import { SearchBar } from "./components/SearchBar";
import { VideoConsultationPanel } from "./components/VideoConsultationPanel";
import { VoiceConsultationPanel } from "./components/VoiceConsultationPanel";
import { communicationEvents, conversations as conversationSeed, messages as messageSeed } from "./mockData";
import type { Conversation, InboxFilter, Message } from "./types";

const overviewItems = [
  { label: "Unread", icon: faMessage, value: (items: Conversation[]) => items.reduce((sum, item) => sum + item.unreadCount, 0) },
  { label: "Urgent", icon: faTriangleExclamation, value: (items: Conversation[]) => items.filter((item) => item.priority === "Urgent").length },
  { label: "Video Requests", icon: faVideo, value: (items: Conversation[]) => items.filter((item) => item.tags.includes("Video Consultations")).length },
  { label: "Voice Calls", icon: faPhone, value: (items: Conversation[]) => items.filter((item) => item.tags.includes("Voice Consultations")).length },
];

export default function CommunicationHubPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [conversations, setConversations] = useState(conversationSeed);
  const [messages, setMessages] = useState<Message[]>(messageSeed);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversationSeed[0]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<InboxFilter>("All");
  const [filterOpen, setFilterOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), 650);
    return () => window.clearTimeout(timeout);
  }, []);

  const filteredConversations = useMemo(() => {
    const normalized = search.toLowerCase().trim();
    return conversations.filter((conversation) => {
      const relatedMessages = messages.filter((message) => message.conversationId === conversation.id).map((message) => `${message.content} ${message.attachmentName ?? ""}`).join(" ");
      const matchesSearch = !normalized || [conversation.patientName, conversation.patientId, conversation.lastMessage, conversation.recentReports.join(" "), conversation.conditions.join(" "), relatedMessages].join(" ").toLowerCase().includes(normalized);
      const matchesFilter = filter === "All" || conversation.tags.includes(filter);
      return matchesSearch && matchesFilter;
    });
  }, [conversations, filter, messages, search]);

  const selectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation);
    setConversations((current) => current.map((item) => item.id === conversation.id ? { ...item, unreadCount: 0, tags: item.tags.filter((tag) => tag !== "Unread") } : item));
  };

  const selectedMessages = messages.filter((message) => message.conversationId === selectedConversation?.id);
  const selectedEvents = communicationEvents.filter((event) => event.conversationId === selectedConversation?.id);

  const sendMessage = (content: string) => {
    if (!selectedConversation) return;
    const message: Message = { id: `msg-${Date.now()}`, conversationId: selectedConversation.id, sender: "doctor", type: "Text", content, timestamp: "Now", status: "Sent" };
    setMessages((current) => [...current, message]);
    setConversations((current) => current.map((item) => item.id === selectedConversation.id ? { ...item, lastMessage: content, lastActivity: "Now" } : item));
  };

  const openWorkspace = () => {
    window.history.pushState({}, "", "/doctor/workspace");
    window.dispatchEvent(new Event("doctor:navigate"));
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]" data-route="/doctor/messages">
      <main className="mx-auto max-w-[1800px] px-3 py-4 sm:px-4 md:px-6">
        <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="mb-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between"><SectionTitle icon={faComments} title="Communication Hub" description="Patient communication operating system with clinical context, shared reports, prescriptions and call workflows." /><div className="flex flex-wrap gap-2"><ActionButton icon={faVideo} onClick={() => setVideoOpen(true)}>Start Video</ActionButton><ActionButton icon={faPhone} onClick={() => setVoiceOpen(true)}>Start Voice</ActionButton><ActionButton icon={faStethoscope} variant="primary" onClick={openWorkspace}>Open Clinical Workspace</ActionButton></div></div>
        </motion.section>
        <section className="mb-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">{overviewItems.map((item, index) => <motion.div key={item.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22, delay: index * 0.025 }} className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"><div className="flex items-center justify-between"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] ring-1 ring-[#2563EB]/15"><FontAwesomeIcon icon={item.icon} /></span><span className="text-2xl font-semibold text-[#0F172A]">{item.value(conversations)}</span></div><p className="mt-3 text-sm font-semibold text-[#0F172A]">{item.label}</p><p className="mt-1 text-xs text-[#64748B]">Live communication queue</p></motion.div>)}</section>
        <div className="mb-4"><SearchBar value={search} onChange={setSearch} onOpenFilters={() => setFilterOpen(true)} /></div>
        <div className="grid gap-4 xl:grid-cols-[360px_minmax(0,1fr)_360px] 2xl:grid-cols-[390px_minmax(0,1fr)_410px]">
          <aside className="xl:sticky xl:top-4 xl:max-h-[calc(100vh-96px)] xl:self-start xl:overflow-y-auto xl:pr-1">{isLoading ? <InboxSkeleton /> : <ConversationList conversations={filteredConversations} selectedConversation={selectedConversation} onSelectConversation={selectConversation} />}</aside>
          <section className="min-w-0">{isLoading ? <MessagesSkeleton /> : <ChatWorkspace conversation={selectedConversation} messages={selectedMessages} onSendMessage={sendMessage} onVideo={() => setVideoOpen(true)} onVoice={() => setVoiceOpen(true)} onWorkspace={openWorkspace} />}</section>
          <aside className="space-y-4 xl:sticky xl:top-4 xl:max-h-[calc(100vh-96px)] xl:self-start xl:overflow-y-auto xl:pr-1">{isLoading || !selectedConversation ? <ContextSkeleton /> : <><PatientContextPanel conversation={selectedConversation} onWorkspace={openWorkspace} /><CommunicationTimeline events={selectedEvents} /></>}</aside>
        </div>
      </main>
      <FilterDrawer open={filterOpen} value={filter} onChange={setFilter} onClose={() => setFilterOpen(false)} />
      <VideoConsultationPanel open={videoOpen} conversation={selectedConversation} onClose={() => setVideoOpen(false)} />
      <VoiceConsultationPanel open={voiceOpen} conversation={selectedConversation} onClose={() => setVoiceOpen(false)} />
    </div>
  );
}