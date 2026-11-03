"use client";

import { useEffect, useMemo, useState } from "react";
import { ClipboardList, Search } from "lucide-react";
import PageHeader from "@/components/patient/PageHeader";
import PrescriptionCard from "@/components/patient/PrescriptionCard";
import { EmptyState } from "@/components/ui/empty-state";
import { SearchInput } from "@/components/ui/input";
import {
  getPrescriptions,
  type PrescriptionSummary,
} from "@/services/prescriptions";

export default function Prescriptions() {
  const [patientId, setPatientId] = useState<number | null>(null);
  const [patientName, setPatientName] = useState("");
  const [profileLoading, setProfileLoading] = useState(true);

  const [prescriptions, setPrescriptions] = useState<PrescriptionSummary[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Read the existing logged-in user from localStorage.
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        setError("Please sign in again to view your prescriptions.");
        return;
      }

      const user = JSON.parse(storedUser);
      const id = Number(user.patient_id);

      if (user.UserType !== "patient" || !Number.isInteger(id) || id <= 0) {
        setError("Unable to identify your patient profile. Please sign in again.");
        return;
      }

      setPatientId(id);
      setPatientName(user.name ?? "");
    } catch (err) {
      console.error("Unable to read the stored user:", err);
      setError("Unable to read your patient profile. Please sign in again.");
    } finally {
      setProfileLoading(false);
    }
  }, []);

  // Fetch prescriptions using patients.id, not users.id.
  useEffect(() => {
    if (profileLoading) return;

    if (!patientId) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function loadPrescriptions() {
      setLoading(true);
      setError("");

      try {
        const data = await getPrescriptions(patientId);

        if (!cancelled) {
          setPrescriptions(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load your prescriptions."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPrescriptions();

    return () => {
      cancelled = true;
    };
  }, [patientId, profileLoading]);

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return prescriptions;

    return prescriptions.filter((rx) =>
      [
        rx.doctor_name,
        rx.facility_name,
        rx.prescription_no,
        rx.purpose,
      ].some((value) => value?.toLowerCase().includes(query))
    );
  }, [prescriptions, searchQuery]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        title="Prescriptions"
        description="Your prescription history and medication instructions"
        icon={<ClipboardList />}
      />

      <div className="mb-6 mt-5 rounded-2xl border border-border bg-card p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-text-primary">
              Prescription history
            </p>

            {patientName && (
              <p className="mt-1 text-xs text-text-muted">
                Patient: {patientName}
              </p>
            )}

            <p className="mt-1 text-xs text-text-muted">
              Select a prescription to view or download the full document.
            </p>
          </div>

          <div className="w-full sm:max-w-sm">
            <SearchInput
              placeholder="Search doctor or clinic..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              onClear={() => setSearchQuery("")}
              className="h-10 rounded-xl text-xs"
            />
          </div>
        </div>
      </div>

      {profileLoading || loading ? (
        <div className="grid gap-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-24 animate-pulse rounded-2xl border border-border bg-card"
            />
          ))}
        </div>
      ) : error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="h-8 w-8" />}
          title="No prescriptions found"
          description={
            searchQuery
              ? "Try a different doctor or clinic name."
              : "Your issued prescriptions will appear here."
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filtered.map((prescription) => (
            <PrescriptionCard
              key={prescription.id}
              prescription={prescription}
            />
          ))}
        </div>
      )}
    </div>
  );
}