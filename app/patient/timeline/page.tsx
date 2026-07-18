"use client";

import PageHeader from "@/components/patient/PageHeader";
import TimelineEventCard from "@/components/patient/TimelineEventCard";
import SummaryMetricCard from "@/components/patient/SummaryMetricCard";
import { EmptyState } from "@/components/ui/empty-state";
import { SearchInput } from "@/components/ui/input";
import { History, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import api from "@/lib/api";
import Loading from "./loading";

interface TimelineMetric {
  label: string;
  value: string;
  icon: string;
}

interface TimelineFilter {
  label: string;
  value: string;
}

interface TimelineEvent {
  icon: string;
  title: string;
  description: string;
  doctor: string;
  timestamp: string;
  category: string;
}

interface TimelineResponse {
  metrics: TimelineMetric[];
  filters: TimelineFilter[];
  timeline: TimelineEvent[];
}

export default function HealthTimeline() {
  const [timelineData, setTimelineData] = useState<TimelineResponse | null>(
    null,
  );

  const [isLoading, setIsLoading] = useState(true);

  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [patientId, setPatientId] = useState<number | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      const user = JSON.parse(storedUser);
      setPatientId(user.patient_id);
      console.log(patientId);
    }
  }, []);

  const fetchTimeline = async () => {
    try {
      const res = await api.get(`/api/patients/${patientId}/timeline`);

      if (res.data.success) {
        setTimelineData(res.data.data);
      }
    } catch (error) {
      console.error("Timeline API Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (patientId) {
      fetchTimeline();
    }
  }, [patientId]);

  // const metrics = [
  //   { label: "Total Consultations", value: "12", icon: "📅" },
  //   { label: "Reports Generated", value: "8", icon: "📄" },
  //   { label: "Treatments Completed", value: "4", icon: "🔄" },
  //   { label: "Years of History", value: "2", icon: "📆" },
  // ];

  const filteredEvents = useMemo(() => {
    if (!timelineData) return [];

    return timelineData.timeline.filter((event) => {
      const matchesCategory =
        activeFilter === "all" || event.category === activeFilter;

      const q = searchQuery.toLowerCase();

      const matchesSearch =
        event.title.toLowerCase().includes(q) ||
        event.description.toLowerCase().includes(q) ||
        event.doctor.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [timelineData, activeFilter, searchQuery]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      {isLoading ? (
        <Loading />
      ) : (
        <>
          <PageHeader
            title="Health Timeline"
            description="Your complete healthcare history in chronological order"
            icon={<History />}
          />

          {/* Summary metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {timelineData?.metrics.map((metric) => (
              <SummaryMetricCard
                key={metric.label}
                label={metric.label}
                value={metric.value}
                icon={metric.icon}
              />
            ))}
          </div>

          {/* Search */}
          <div className="mb-4">
            <SearchInput
              placeholder="Search your health timeline..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClear={() => setSearchQuery("")}
              className="h-12 rounded-xl text-sm"
            />
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {timelineData?.filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 ${
                  activeFilter === f.value
                    ? "bg-primary text-on-primary shadow-md"
                    : "bg-card border border-border text-text-secondary hover:bg-surface-subtle"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Timeline events */}
          <div className="rounded-2xl border border-border bg-card shadow-sm">
            <div className="relative px-4 sm:px-6 py-4">
              {/* Vertical line */}
              <div className="absolute left-[29px] sm:left-[33px] top-0 bottom-0 w-0.5 bg-border" />

              <div className="space-y-1 relative">
                {filteredEvents.length === 0 ? (
                  <EmptyState
                    icon={<Search className="h-8 w-8" />}
                    title="No events found"
                    description="Try adjusting your search or filter."
                    size="sm"
                  />
                ) : (
                  filteredEvents.map((event, idx) => (
                    <TimelineEventCard key={idx} {...event} />
                  ))
                )}
              </div>
            </div>

            {filteredEvents.length > 0 && (
              <div className="border-t border-border px-6 py-4 text-center">
                <p className="text-xs text-text-muted">
                  Showing {filteredEvents.length} of{" "}
                  {timelineData?.timeline?.length ?? 0} events
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
