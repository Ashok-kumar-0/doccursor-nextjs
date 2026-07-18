"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import SectionCard from "@/components/patient/SectionCard";
import ChatMessage from "@/components/patient/ChatMessage";
import MessageComposer from "@/components/patient/MessageComposer";
import SharedFileCard from "@/components/patient/SharedFileCard";
import SuggestedActionCard from "@/components/patient/SuggestedActionCard";
import api from "@/lib/api";
import Loading from "../loading";

// const conversationData: Record<
//   string,
//   {
//     doctorName: string;
//     specialty: string;
//     status: string;
//     lastActive: string;
//     messages: {
//       content: string;
//       time: string;
//       sender: "patient" | "doctor";
//       doctorName?: string;
//       attachment?: { name: string; type: string; size: string };
//     }[];
//     sharedFiles: { name: string; type: string; date: string; size: string }[];
//   }
// > = {
//   "doc-001": {
//     doctorName: "Dr. Sarah Chen",
//     specialty: "Primary Care · Internal Medicine",
//     status: "Online",
//     lastActive: "Active now",
//     messages: [
//       {
//         content:
//           "Hello! I received your lab results from this morning. Everything looks good.",
//         time: "10:32 AM",
//         sender: "doctor",
//         doctorName: "Dr. Sarah Chen",
//       },
//       {
//         content: "That's great to hear! How were my results overall?",
//         time: "10:35 AM",
//         sender: "patient",
//       },
//       {
//         content:
//           "Your CBC and metabolic panel are all within normal ranges. Your cholesterol has improved since our last visit — down to 185 from 210.",
//         time: "10:38 AM",
//         sender: "doctor",
//         doctorName: "Dr. Sarah Chen",
//       },
//       {
//         content: "Wonderful! The dietary changes seem to be working then.",
//         time: "10:40 AM",
//         sender: "patient",
//       },
//       {
//         content:
//           "Absolutely! Your HbA1c is at 7.2%, which is slightly above target. I'd like to discuss adjusting your Metformin dosage at our next appointment.",
//         time: "10:43 AM",
//         sender: "doctor",
//         doctorName: "Dr. Sarah Chen",
//       },
//       {
//         content: "I understand. Should I be concerned about the HbA1c level?",
//         time: "10:45 AM",
//         sender: "patient",
//       },
//       {
//         content:
//           "Not at all — this is a normal part of diabetes management. We're making good progress. I'd like to increase your Metformin to 1000mg twice daily and see how you respond.",
//         time: "10:48 AM",
//         sender: "doctor",
//         doctorName: "Dr. Sarah Chen",
//       },
//       {
//         content:
//           "That sounds like a good plan. I'll start with the new dosage.",
//         time: "10:50 AM",
//         sender: "patient",
//       },
//       {
//         content:
//           "Perfect. I've also attached a summary of your latest lab results for reference. Let's discuss further at your upcoming appointment on June 24th.",
//         time: "10:52 AM",
//         sender: "doctor",
//         doctorName: "Dr. Sarah Chen",
//         attachment: {
//           name: "Lab_Results_Summary_Jun2025.pdf",
//           type: "PDF",
//           size: "245 KB",
//         },
//       },
//       {
//         content: "Thank you, Dr. Chen! See you on the 24th.",
//         time: "10:55 AM",
//         sender: "patient",
//       },
//     ],
//     sharedFiles: [
//       {
//         name: "Lab_Results_Summary_Jun2025.pdf",
//         type: "PDF",
//         date: "Today",
//         size: "245 KB",
//       },
//       {
//         name: "Annual_Physical_Notes.pdf",
//         type: "PDF",
//         date: "Jun 13, 2025",
//         size: "312 KB",
//       },
//       {
//         name: "Diabetes_Care_Plan.pdf",
//         type: "PDF",
//         date: "Apr 2025",
//         size: "180 KB",
//       },
//       {
//         name: "Medication_Schedule.pdf",
//         type: "PDF",
//         date: "Apr 2025",
//         size: "95 KB",
//       },
//     ],
//   },
// };

// const defaultConv = conversationData["doc-001"];

export default function Conversation() {
  const params = useParams();
  const id = params.id as string;
  // const conv = conversationData[id] || defaultConv;
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [patientId, setPatientId] = useState<number | null>(null);
  const [conversation, setConversation] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      setLoading(false);
      return;
    }

    const user = JSON.parse(storedUser);

    setPatientId(user.patient_id);
  }, []);


useEffect(() => {
  const data = sessionStorage.getItem("selectedConversation");
  if (data) {
    setConversation(JSON.parse(data));
  }
  console.log(data);
}, []);

  const fetchMessages = async () => {
    try {
      const res = await api.get(`/api/conversations/${id}/messages`);

      if (res.data.success) {
        // setConversation(res.data.conversation);
        setMessages(res.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    try {
      const res = await api.post(`/api/conversations/${id}/messages`, {
        sender_type: "patient",
        sender_id: patientId,
        message: text,
      });

      if (res.data.success) {
        await fetchMessages();
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, [id]);

  useEffect(() => {
    if (id) {
      api.post(`/api/conversations/${id}/mark-read`);
    }
  }, [id]);

  const suggestedActions = [
    {
      icon: "📅",
      label: "Book Follow-Up",
      description: "Schedule next appointment",
    },
    {
      icon: "📤",
      label: "Upload Report",
      description: "Share documents with doctor",
    },
    {
      icon: "💊",
      label: "View Prescription",
      description: "Check current medications",
    },
    {
      icon: "⊚",
      label: "View Treatment",
      description: "Review treatment plan",
    },
  ];

  const sharedFiles = Array.from(
    new Map(
      (Array.isArray(messages) ? messages : [])
        .filter((msg) => msg?.attachmentName)
        .map((msg) => [
          msg.attachmentName,
          {
            name: msg.attachmentName,
            type: msg.attachmentName.split(".").pop()?.toUpperCase() || "FILE",
            date: msg.timestamp,
            size: "-",
          },
        ]),
    ).values(),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      {loading ? (
        <Loading />
      ) : (
        <>
          <Link
            href="/patient/messages"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-primary transition-colors mb-4"
          >
            <span>←</span>
            <span>Back to Messages</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Conversation */}
            <div className="lg:col-span-3">
              {/* Header */}
              <div className="rounded-2xl bg-card border border-border shadow-sm mb-4">
                <div className="flex items-center gap-4 px-6 py-4">
                  <div className="relative flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-on-primary text-sm font-bold">
                      Dr. {(conversation?.doctor_name ?? "")
                        .split(" ")
                        .map((s: string) => s.charAt(0))
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-card bg-emerald-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-semibold text-text-primary">
                        {conversation?.doctor_name}
                      </h2>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                        {conversation?.status}
                      </span>
                    </div>
                    <p className="text-xs text-text-muted">
                      {conversation?.doctor_specialization}
                    </p>
                    <p className="text-[10px] text-emerald-600 mt-0.5">
                      {conversation?.lastActive}
                    </p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="rounded-2xl bg-card border border-border shadow-sm p-4 sm:p-6 mb-4">
                <div className="space-y-4">
                  {/* Date separator */}
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex-1 h-px bg-border" />
                    <span className="text-[10px] font-medium text-text-muted">
                      Today
                    </span>
                    <div className="flex-1 h-px bg-border" />
                  </div>
                  {messages.map((msg: any) => (
                    <ChatMessage
                      key={msg.id}
                      content={msg.content}
                      time={msg.timestamp}
                      sender={msg.sender}
                      doctorName={conversation?.doctor_name}
                      attachment={
                        msg.attachmentName
                          ? {
                              name: msg.attachmentName,
                              type:
                                msg.attachmentName
                                  .split(".")
                                  .pop()
                                  ?.toUpperCase() || "FILE",
                              size: "-",
                            }
                          : undefined
                      }
                    />
                  ))}
                </div>
              </div>

              {/* Composer */}
              <MessageComposer onSend={sendMessage} />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Medical Context */}
              <SectionCard
                title="Medical Context"
                subtitle="Related to this conversation"
              >
                <div className="space-y-2">
                  {[
                    {
                      title: "Annual Physical Exam",
                      type: "Appointment",
                      date: "Jun 13, 2025",
                      href: "/patient/appointments/apt-001",
                      icon: "📅",
                    },
                    {
                      title: "Diabetes Management",
                      type: "Treatment",
                      date: "Active",
                      href: "/patient/treatments/trt-001",
                      icon: "🩸",
                    },
                    {
                      title: "Complete Blood Count",
                      type: "Report",
                      date: "Jun 2, 2025",
                      href: "/patient/reports/rpt-001",
                      icon: "🔬",
                    },
                    {
                      title: "Metformin Prescription",
                      type: "Prescription",
                      date: "May 8, 2025",
                      href: "/patient/prescriptions/rx-001",
                      icon: "💊",
                    },
                  ].map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="flex items-center gap-3 rounded-xl border border-border p-3 hover:shadow-md transition-all group"
                    >
                      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-sm group-hover:bg-surface-hover transition-colors">
                        {item.icon}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-text-primary group-hover:text-primary transition-colors line-clamp-1">
                          {item.title}
                        </p>
                        <p className="text-[10px] text-text-muted">
                          {item.type} · {item.date}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </SectionCard>

              {/* Suggested Actions */}
              <SectionCard title="Suggested Actions" subtitle="Quick shortcuts">
                <div className="space-y-2">
                  {suggestedActions.map((action) => (
                    <SuggestedActionCard key={action.label} {...action} />
                  ))}
                </div>
              </SectionCard>

              {/* Shared Files */}
              <SectionCard
                title="Shared Files"
                subtitle={`${sharedFiles.length} file${sharedFiles.length !== 1 ? "s" : ""}`}
              >
                <div className="space-y-2">
                  {sharedFiles.length > 0 ? (
                    sharedFiles.map((file) => (
                      <SharedFileCard key={file.name} {...file} />
                    ))
                  ) : (
                    <p className="text-xs text-text-muted text-center py-4">
                      No shared files yet.
                    </p>
                  )}
                </div>
              </SectionCard>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
