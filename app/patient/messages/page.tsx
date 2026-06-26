"use client";

import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import CommunicationSummaryCard from "@/components/patient/CommunicationSummaryCard";
import ConversationCard from "@/components/patient/ConversationCard";

const categories = [
  { label: "All Messages", value: "all" },
  { label: "Unread", value: "unread" },
  { label: "Appointments", value: "appointments" },
  { label: "Reports", value: "reports" },
  { label: "Prescriptions", value: "prescriptions" },
];

const conversations = [
  { id: "doc-001", name: "Dr. Sarah Chen", specialty: "Primary Care", lastMessage: "Your lab results look great. Let's discuss at your next appointment.", timestamp: "2h", unread: true, online: true },
  { id: "doc-002", name: "Dr. Michael Park", specialty: "Cardiology", lastMessage: "Reminder: Please complete the 24-hour Holter monitor recording.", timestamp: "1d", unread: false, online: true },
  { id: "doc-003", name: "Dr. Anna Rivera", specialty: "Physical Therapy", lastMessage: "Great progress on your knee mobility! Let's increase to 3 sets.", timestamp: "2d", unread: false, online: false },
  { id: "doc-005", name: "Dr. Lisa Wong", specialty: "Radiology", lastMessage: "Your chest X-ray results have been uploaded for review.", timestamp: "3d", unread: false, online: false },
  { id: "doc-004", name: "Dr. Emily Torres", specialty: "Nutrition", lastMessage: "Looking forward to our initial consultation on Jul 15.", timestamp: "5d", unread: false, online: true },
  { id: "doc-006", name: "Dr. James Carter", specialty: "Endocrinology", lastMessage: "Your thyroid panel results are ready for discussion.", timestamp: "1w", unread: false, online: false },
];

const quickContacts = [
  { id: "doc-001", name: "Dr. Sarah Chen", specialty: "Primary Care" },
  { id: "doc-002", name: "Dr. Michael Park", specialty: "Cardiology" },
  { id: "doc-003", name: "Dr. Anna Rivera", specialty: "Physical Therapy" },
  { id: "doc-004", name: "Dr. Emily Torres", specialty: "Nutrition" },
];

export default function Messages() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = conversations.filter((c) => {
    const matchesCategory = activeCategory === "all" || (activeCategory === "unread" && c.unread);
    const matchesSearch = !searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const unreadCount = conversations.filter((c) => c.unread).length;
  const onlineCount = conversations.filter((c) => c.online).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Messages" description="Communicate with your care team" />

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <CommunicationSummaryCard label="Active Conversations" value={conversations.length} icon="💬" />
        <CommunicationSummaryCard label="Unread Messages" value={unreadCount} icon="🔔" color={unreadCount > 0 ? "text-[#0b3b5c]" : "text-[#1a2a3a]"} />
        <CommunicationSummaryCard label="Doctors Available" value={onlineCount} icon="✓" color="text-emerald-600" />
        <CommunicationSummaryCard label="Recent Activity" value="Today" icon="🔄" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversation List */}
        <div className="lg:col-span-2">
          {/* Search + Filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#6b7f94]">🔍</span>
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-[#d0dbe8] bg-white py-2.5 pl-8 pr-3 text-xs text-[#1a2a3a] placeholder:text-[#6b7f94] focus:outline-none focus:ring-2 focus:ring-[#0b3b5c]/20 focus:border-[#0b3b5c] transition-all"
              />
            </div>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                  activeCategory === cat.value
                    ? "bg-[#0b3b5c] text-white shadow-sm"
                    : "bg-white border border-[#eef2f6] text-[#4a5b6e] hover:bg-[#f0f4f9]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Conversations */}
          <SectionCard title="" subtitle="">
            <div className="space-y-1">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <span className="text-3xl mb-3">💬</span>
                  <p className="text-sm font-medium text-[#1a2a3a]">No conversations found</p>
                  <p className="text-xs text-[#6b7f94] mt-1">Try adjusting your filter</p>
                </div>
              ) : (
                filtered.map((conv) => (
                  <ConversationCard key={conv.id} {...conv} />
                ))
              )}
            </div>
          </SectionCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Contact */}
          <SectionCard title="Quick Contact" subtitle="Commonly contacted doctors">
            <div className="space-y-2">
              {quickContacts.map((doc) => (
                <Link
                  key={doc.id}
                  href={`/patient/messages/${doc.id}`}
                  className="flex items-center gap-3 rounded-xl border border-[#eef2f6] p-3 hover:shadow-md transition-all group"
                >
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#f0f4f9] text-xs font-semibold text-[#0b3b5c] group-hover:bg-[#e8f0fe] transition-colors">
                    {doc.name.split(" ").map((s) => s[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#1a2a3a] group-hover:text-[#0b3b5c] transition-colors">{doc.name}</p>
                    <p className="text-xs text-[#6b7f94]">{doc.specialty}</p>
                  </div>
                  <span className="text-sm text-[#6b7f94] group-hover:text-[#0b3b5c] transition-colors">→</span>
                </Link>
              ))}
            </div>
          </SectionCard>

          {/* Quick actions */}
          <div className="space-y-2">
            <Link href="/patient/appointments" className="flex items-center gap-3 rounded-xl bg-white border border-[#eef2f6] p-4 hover:shadow-md transition-all group">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[#f0f4f9] text-lg group-hover:bg-[#e8f0fe] transition-colors">📅</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#1a2a3a]">Book Appointment</p>
                <p className="text-xs text-[#6b7f94]">Schedule a visit with your doctor</p>
              </div>
            </Link>
            <Link href="/patient/records" className="flex items-center gap-3 rounded-xl bg-white border border-[#eef2f6] p-4 hover:shadow-md transition-all group">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[#f0f4f9] text-lg group-hover:bg-[#e8f0fe] transition-colors">📤</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#1a2a3a]">Upload Report</p>
                <p className="text-xs text-[#6b7f94]">Share documents with your doctor</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
