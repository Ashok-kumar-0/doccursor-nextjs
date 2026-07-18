"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Star,
  Video,
  MessageCircle,
  Calendar,
  Verified,
  Bookmark,
} from "lucide-react";

interface DoctorCardProps {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating?: number;
  availability: string;
  favorite?: boolean;

  onlineFee?: string;
  physicalFee?: string;

  loading?: boolean;
  empty?: boolean;
}

export default function DoctorCard({
  id,
  name,
  specialty,
  experience,
  rating = 0,
  availability,
  favorite,
  onlineFee,
  physicalFee,
  loading,
  empty,
}: DoctorCardProps) {
  if (loading) {
    return (
      <Card className="p-3">
        <div className="flex gap-4">
          <div className="h-14 w-14 rounded-2xl bg-border animate-pulse" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-32 rounded bg-border animate-pulse" />
            <div className="h-3 w-24 rounded bg-border animate-pulse" />
          </div>
        </div>
      </Card>
    );
  }

  if (empty) {
    return (
      <Card className="flex flex-col items-center justify-center p-8 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-subtle text-primary">
          👨‍⚕️
        </div>
        <p className="text-sm font-semibold">No doctors available</p>
        <p className="text-xs text-text-muted mt-1">Try adjusting filters</p>
      </Card>
    );
  }

  const isAvailable = availability.toLowerCase().includes("available");

  return (
    <div className="group block">
      <Card variant="interactive" className="p-3">
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <Avatar name={name} size="xl" verified={true} />
            {isAvailable ? (
              <span
                className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-card bg-success shadow-sm"
                aria-label="Available"
              />
            ) : (
              <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-card bg-warning" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="truncate text-[0.9375rem] font-semibold tracking-tight text-text-primary group-hover:text-primary transition-colors">
                    {name}
                  </p>
                  <Verified
                    className="h-4 w-4 shrink-0 text-primary"
                    aria-label="Verified doctor"
                  />
                </div>
                <p className="mt-0.5 truncate text-xs font-medium text-primary">
                  {specialty}
                </p>
                <p className="mt-0.5 text-[0.6875rem] text-text-muted">
                  {experience} experience
                </p>
                <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-text-muted">
                  {onlineFee && (
                    <span className="rounded-full bg-surface-subtle px-2 py-1">
                      Video ₹{onlineFee}
                    </span>
                  )}

                  {physicalFee && (
                    <span className="rounded-full bg-surface-subtle px-2 py-1">
                      Clinic ₹{physicalFee}
                    </span>
                  )}
                </div>
              </div>
              {favorite ? (
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-500 ring-1 ring-amber-100">
                  <Bookmark className="h-3.5 w-3.5 fill-current" />
                </span>
              ) : null}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <Badge variant="neutral" size="sm" className="gap-1">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                {rating ? rating.toFixed(1) : "N/A"}
              </Badge>
              <Badge
                variant={isAvailable ? "success" : "warning"}
                size="sm"
                dot
                pulse={isAvailable}
              >
                {availability}
              </Badge>
              <Badge variant="default" size="sm" className="gap-1">
                <Video className="h-3 w-3" /> Video
              </Badge>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <Button
            style={{
              borderRadius: "16px",
              padding: "0 10px",
            }}
            variant="outline"
            size="sm"
            className="w-full rounded-2xl px-2 text-xs"
            onClick={(e) => e.preventDefault()}
          >
            <Calendar className="h-3.5 w-3.5" />
            Profile
          </Button>
          <Link href="/patient/messages">
            <Button
              style={{
                borderRadius: "16px",
                padding: "0 10px",
              }}
              variant="secondary"
              size="sm"
              className="w-full rounded-2xl px-2 text-xs"
              onClick={(e) => e.preventDefault()}
            >
              {/* <MessageCircle className="h-3.5 w-3.5" /> */}
              Message
            </Button>
          </Link>
          <Link href="/search-doctor">
            <Button
              style={{
                borderRadius: "16px",
                padding: "0 10px",
              }}
              variant="primary"
              size="sm"
              className="w-full rounded-2xl px-2 text-xs"
              onClick={(e) => e.preventDefault()}
            >
              Book
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
