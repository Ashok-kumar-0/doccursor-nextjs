"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faFileWaveform, faMicroscope, faXRay } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ActionButton } from "./ActionButton";
import { SectionTitle } from "./SectionTitle";
import { EmptyState } from "./SkeletonStates";
import { StatusBadge } from "./StatusBadge";
import type { Report } from "../types";

const reportIcon = (type: string) => {
  if (type.toLowerCase().includes("x-ray")) return faXRay;
  if (type.toLowerCase().includes("lab")) return faMicroscope;
  return faFileWaveform;
};

export function ReportCard({ reports }: { reports: Report[] }) {
  const [openId, setOpenId] = useState(reports[0]?.id ?? "");

  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="mb-3">
        <SectionTitle
          icon={faFileWaveform}
          title="Reports"
          description="Latest labs, scans and clinical documents."
          action={<ActionButton icon={faDownload} variant="ghost" className="px-2 py-1.5">View all</ActionButton>}
        />
      </div>

      {reports.length ? (
        <div className="space-y-2">
          {reports.map((report) => {
            const isOpen = openId === report.id;
            return (
              <motion.div
                key={report.id}
                layout
                whileHover={{ y: -1 }}
                transition={{ duration: 0.2 }}
                className="rounded-xl border border-[#E2E8F0] bg-white transition hover:border-slate-300 hover:shadow-[0_8px_18px_rgba(15,23,42,0.05)]"
              >
                <button type="button" onClick={() => setOpenId(isOpen ? "" : report.id)} className="w-full p-3 text-left">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 gap-2">
                      <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-lg bg-[#F8FAFC] text-[#2563EB] ring-1 ring-[#E2E8F0]">
                        <FontAwesomeIcon icon={reportIcon(report.type)} className="h-3 w-3" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#0F172A]">{report.name}</p>
                        <p className="mt-1 text-[11px] text-[#64748B]">{report.type} - {report.date}</p>
                      </div>
                    </div>
                    <StatusBadge label={report.status} tone={report.status === "Needs action" ? "amber" : "green"} icon={reportIcon(report.type)} />
                  </div>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 text-xs leading-5 text-slate-600">{report.summary}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {report.highlights.map((highlight) => (
                            <span key={highlight} className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600">
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </button>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <EmptyState title="No reports available" description="Lab reports, imaging and uploaded documents will appear here after import." />
      )}
    </section>
  );
}