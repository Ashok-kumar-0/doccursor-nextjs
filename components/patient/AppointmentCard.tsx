"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
// import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faClock,
  faGripVertical,
  faMessage,
  faStethoscope,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";

interface AppointmentCardProps {
  id: string;
  doctor: string;
  specialty: string;
  date: string;
  time: string;
  location: string;
  type: string;
  status: "confirmed" | "completed" | "cancelled" | "rescheduled";
  appointment_status: string;
  payment_status: string;
  consultation_type: string;
  is_online: boolean;
  loading?: boolean;
}

const statusMap = {
  confirmed: "success",
  completed: "info",
  cancelled: "danger",
  rescheduled: "warning",
} as const;

export default function AppointmentCard({
  id,
  doctor,
  specialty,
  date,
  time,
  location,
  type,
  status,
  appointment_status,
  payment_status,
  consultation_type,
  is_online,
  loading,
}: AppointmentCardProps) {
  if (loading) {
    return (
      <Card className="p-5">
        <div className="flex gap-3">
          <div className="h-12 w-12 rounded-full bg-border animate-pulse" />
          <div className="space-y-2">
            <div className="h-4 w-32 rounded bg-border animate-pulse" />
            <div className="h-3 w-20 rounded bg-border animate-pulse" />
          </div>
        </div>
      </Card>
    );
  }

  const canJoinSession =
    is_online &&
    payment_status?.toLowerCase() === "paid" &&
    appointment_status?.toLowerCase() === "confirmed";

  return (
    <Card variant="interactive" className="p-5">
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Avatar name={doctor} size="lg" />
          <div className="min-w-0">
            <p className="truncate text-[0.9375rem] font-semibold tracking-tight text-text-primary">
              {doctor}
            </p>
            <p className="truncate text-xs text-text-muted">{specialty}</p>
          </div>
        </div>
        <Badge variant={statusMap[status]} size="sm">
          {status}
        </Badge>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-surface-subtle p-2.5 ring-1 ring-border">
          <p className="ds-label text-[0.625rem]">Date</p>
          <p className="mt-1 text-sm font-semibold text-text-primary">{date}</p>
        </div>
        <div className="rounded-xl bg-surface-subtle p-2.5 ring-1 ring-border">
          <p className="ds-label text-[0.625rem]">Time</p>
          <p className="mt-1 text-sm font-semibold text-text-primary">{time}</p>
        </div>
        <div className="rounded-xl bg-surface-subtle p-2.5 ring-1 ring-border">
          <p className="ds-label text-[0.625rem]">Location</p>
          <p className="mt-1 truncate text-xs font-medium text-text-primary">
            {location}
          </p>
        </div>
        <div className="rounded-xl bg-surface-subtle p-2.5 ring-1 ring-border">
          <p className="ds-label text-[0.625rem]">Type</p>
          <p className="mt-1 truncate text-xs font-medium text-text-primary">
            {type}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-border pt-4">
        <Link href={`/patient/appointments/${id}`}>
          <Button size="sm" variant="primary">
            View Details
          </Button>
        </Link>
        {status === "confirmed" && (
          <>
            <Button variant="secondary" size="sm">
              Reschedule
            </Button>

            {canJoinSession && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const numericId = Number(id.replace(/\D/g, ""));

                  if (numericId) {
                    window.location.href = `/consultation/${numericId}`;
                  }
                }}
              >
                <span className="mr-1.5">
                  <FontAwesomeIcon icon={faVideo} className="h-3.5 w-3.5" />
                </span>
                Join Session
              </Button>
            )}
          </>
        )}
        {/* <Button variant="ghost" size="sm">
          Contact
        </Button> */}
      </div>
    </Card>
  );
}
