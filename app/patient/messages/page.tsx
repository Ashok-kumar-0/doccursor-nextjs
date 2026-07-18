"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import SummaryMetricCard from "@/components/patient/SummaryMetricCard";
import ConversationCard from "@/components/patient/ConversationCard";
import { EmptyState } from "@/components/ui/empty-state";
import { SearchInput } from "@/components/ui/input";
import { MessageCircle, Search } from "lucide-react";
import api from "@/lib/api";

const categories = [
  { label: "All Messages", value: "all" },
  { label: "Unread", value: "unread" },
  // { label: "Appointments", value: "appointments" },
  // { label: "Reports", value: "reports" },
  // { label: "Prescriptions", value: "prescriptions" },
];

// const conversations = [
//   { id: "doc-001", name: "Dr. Sarah Chen", specialty: "Primary Care", lastMessage: "Your lab results look great. Let's discuss at your next appointment.", timestamp: "2h", unread: true, online: true },
//   { id: "doc-002", name: "Dr. Michael Park", specialty: "Cardiology", lastMessage: "Reminder: Please complete the 24-hour Holter monitor recording.", timestamp: "1d", unread: false, online: true },
//   { id: "doc-003", name: "Dr. Anna Rivera", specialty: "Physical Therapy", lastMessage: "Great progress on your knee mobility! Let's increase to 3 sets.", timestamp: "2d", unread: false, online: false },
//   { id: "doc-005", name: "Dr. Lisa Wong", specialty: "Radiology", lastMessage: "Your chest X-ray results have been uploaded for review.", timestamp: "3d", unread: false, online: false },
//   { id: "doc-004", name: "Dr. Emily Torres", specialty: "Nutrition", lastMessage: "Looking forward to our initial consultation on Jul 15.", timestamp: "5d", unread: false, online: true },
//   { id: "doc-006", name: "Dr. James Carter", specialty: "Endocrinology", lastMessage: "Your thyroid panel results are ready for discussion.", timestamp: "1w", unread: false, online: false },
// ];

// const quickContacts = [
//   { id: "doc-001", name: "Dr. Sarah Chen", specialty: "Primary Care" },
//   { id: "doc-002", name: "Dr. Michael Park", specialty: "Cardiology" },
//   { id: "doc-003", name: "Dr. Anna Rivera", specialty: "Physical Therapy" },
//   { id: "doc-004", name: "Dr. Emily Torres", specialty: "Nutrition" },
// ];

interface QuickContact {
  id: number;
  name: string;
  specialization: string;
}

export default function Messages() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickContacts, setQuickContacts] = useState<QuickContact[]>([]);

  const [conversations, setConversations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [patientId, setPatientId] = useState<number | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      setLoading(false);
      return;
    }

    const user = JSON.parse(storedUser);

    setPatientId(user.patient_id);
  }, []);

  const fetchConversations = async () => {
    try {
      const res = await api.get("/api/conversations", {
        params: {
          // user_type: "patient",
          patient_id: patientId,
        },
      });

      if (res.data.success) {
        setConversations(res.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMyDoctors = async () => {
    try {
      const res = await api.get(`/api/patients/${patientId}/my-doctors`);

      if (res.data.success) {
        setQuickContacts(res.data.data);
      }
    } catch (err) {
      console.error("My Doctors API Error:", err);
    }
  };

  useEffect(() => {
    if (patientId) {
      fetchConversations();
      fetchMyDoctors();
    }
  }, [patientId]);

  const filtered = conversations.filter((c: any) => {
    const matchesCategory =
      activeCategory === "all" || (activeCategory === "unread" && c.unread);

    const matchesSearch =
      !searchQuery ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.specialty.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });
  const unreadCount = conversations.filter((c) => c.unread).length;
  const onlineCount = conversations.filter((c) => c.online).length;

  return (
    <div className="mx-auto flex w-full max-w-[480px] flex-col gap-5 px-4 py-5 pb-24 sm:max-w-6xl sm:px-6 lg:px-8 sm:pb-6">
      <PageHeader
        title="Messages"
        description="Communicate with your care team"
        icon={<MessageCircle />}
      />

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <SummaryMetricCard
          label="Active Conversations"
          value={conversations.length}
          icon="💬"
        />
        <SummaryMetricCard
          label="Unread Messages"
          value={unreadCount}
          icon="🔔"
          color={unreadCount > 0 ? "text-primary" : "text-text-primary"}
        />
        <SummaryMetricCard
          label="Doctors Available"
          value={onlineCount}
          icon="✓"
          color="text-emerald-600"
        />
        <SummaryMetricCard label="Recent Activity" value="Today" icon="🔄" />
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col gap-3">
        <SearchInput
          placeholder="Search conversations..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onClear={() => setSearchQuery("")}
          className="h-10 rounded-xl text-xs"
        />
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                activeCategory === cat.value
                  ? "bg-primary text-on-primary shadow-sm"
                  : "bg-card border border-border text-text-secondary hover:bg-surface-subtle"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
        {/* Conversation List */}
        <div className="sm:col-span-2">
          {filtered.length === 0 ? (
            <EmptyState
              icon={<MessageCircle className="h-8 w-8" />}
              title="No conversations found"
              description="Try adjusting your filter."
              size="sm"
            />
          ) : (
            <div className="space-y-1">
              {filtered.map((conv) => (
                <ConversationCard
                  key={conv.id}
                  conversation={conv}
                  id={String(conv.id)}
                  name={conv.patientName}
                  doctor_name={conv.doctor_name}
                  doctor_specialization={conv.doctor_specialization}
                  doctor_photo={conv.doctor_photo}
                  specialty={conv.conditions.join(", ") || "No Conditions"}
                  lastMessage={conv.lastMessage}
                  timestamp={conv.lastActivity}
                  unread={conv.unreadCount > 0}
                  online={false}
                />
              ))}
            </div>
          )}
        </div>

        {/* Quick Contact + Actions */}
        <div className="space-y-5">
          <SectionCard
            title="Quick Contact"
            subtitle="Commonly contacted doctors"
          >
            <div className="space-y-2">
              {quickContacts.map((doc) => (
                <Link
                  key={doc.id}
                  href={`/patient/messages/${doc.id}`}
                  className="flex items-center gap-3 rounded-xl border border-border p-3 hover:shadow-md transition-all group"
                >
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-surface-subtle text-xs font-semibold text-primary group-hover:bg-surface-hover transition-colors">
                    {doc.name
                      .split(" ")
                      .map((s: string) => s[0])
                      .join("")
                      .slice(0, 2)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-primary group-hover:text-primary transition-colors">
                      {doc.name}
                    </p>

                    <p className="text-xs text-text-muted">{doc.specialization}</p>
                  </div>

                  <span className="text-sm text-text-muted group-hover:text-primary transition-colors">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </SectionCard>

          <div className="space-y-2">
            <Link
              href="/patient/appointments"
              className="flex items-center gap-3 rounded-xl bg-card border border-border p-4 hover:shadow-md transition-all group"
            >
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-lg group-hover:bg-surface-hover transition-colors">
                📅
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-text-primary">
                  Book Appointment
                </p>
                <p className="text-xs text-text-muted">
                  Schedule a visit with your doctor
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
