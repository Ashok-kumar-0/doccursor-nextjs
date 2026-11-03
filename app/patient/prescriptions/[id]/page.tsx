// "use client";

// import { useParams } from "next/navigation";
// import Link from "next/link";
// import SectionCard from "@/components/patient/SectionCard";
// import MedicationItemCard from "@/components/patient/MedicationItemCard";
// import RefillCard from "@/components/patient/RefillCard";
// import RelatedRecordCard from "@/components/patient/RelatedRecordCard";

// const prescriptionData: Record<string, {
//   id: string;
//   doctor: string;
//   issueDate: string;
//   duration: string;
//   purpose: string;
//   status: string;
//   treatmentInstructions: string;
//   medications: { name: string; dosage: string; schedule: string; instructions: string }[];
//   refills: { medication: string; refillsRemaining: number; lastFilled: string; nextRefillDate: string; status: "available" | "due" | "expired" }[];
// }> = {
//   "rx-001": {
//     id: "RX-2025-001",
//     doctor: "Dr. Sarah Chen",
//     issueDate: "May 8, 2025",
//     duration: "90 days",
//     purpose: "Type 2 Diabetes Management",
//     status: "Active",
//     treatmentInstructions: "Take Metformin with meals to reduce gastrointestinal side effects. Monitor blood glucose levels daily. Maintain a consistent carbohydrate intake. Follow up with HbA1c test in 3 months. Report any signs of hypoglycemia (dizziness, sweating, confusion) immediately.",
//     medications: [
//       {
//         name: "Metformin",
//         dosage: "500 mg",
//         schedule: "Twice daily",
//         instructions: "Take one tablet with breakfast and one with dinner. Swallow whole with water. Do not crush or chew.",
//       },
//     ],
//     refills: [
//       {
//         medication: "Metformin 500 mg",
//         refillsRemaining: 2,
//         lastFilled: "May 8, 2025",
//         nextRefillDate: "August 8, 2025",
//         status: "available",
//       },
//     ],
//   },
//   "rx-002": {
//     id: "RX-2025-002",
//     doctor: "Dr. Michael Park",
//     issueDate: "Apr 10, 2025",
//     duration: "90 days",
//     purpose: "Cholesterol Management",
//     status: "Active",
//     treatmentInstructions: "Take Atorvastatin at bedtime for optimal cholesterol synthesis inhibition. Avoid grapefruit and grapefruit juice as it may increase side effects. Follow a heart-healthy diet low in saturated fats. Repeat lipid panel in 6 months.",
//     medications: [
//       {
//         name: "Atorvastatin",
//         dosage: "20 mg",
//         schedule: "Once daily at bedtime",
//         instructions: "Take one tablet at the same time each evening. Can be taken with or without food. Do not consume grapefruit products.",
//       },
//     ],
//     refills: [
//       {
//         medication: "Atorvastatin 20 mg",
//         refillsRemaining: 1,
//         lastFilled: "Apr 10, 2025",
//         nextRefillDate: "July 10, 2025",
//         status: "available",
//       },
//     ],
//   },
//   "rx-003": {
//     id: "RX-2025-003",
//     doctor: "Dr. Michael Park",
//     issueDate: "Apr 3, 2025",
//     duration: "90 days",
//     purpose: "Hypertension Control",
//     status: "Active",
//     treatmentInstructions: "Take Lisinopril in the morning to manage blood pressure throughout the day. Monitor blood pressure weekly and log readings. Reduce sodium intake to less than 2,000 mg daily. Follow up with Dr. Park in 3 months.",
//     medications: [
//       {
//         name: "Lisinopril",
//         dosage: "10 mg",
//         schedule: "Once daily in the morning",
//         instructions: "Take one tablet daily. May cause dizziness initially — avoid driving until you know how it affects you. Stay hydrated.",
//       },
//     ],
//     refills: [
//       {
//         medication: "Lisinopril 10 mg",
//         refillsRemaining: 2,
//         lastFilled: "Apr 3, 2025",
//         nextRefillDate: "July 3, 2025",
//         status: "available",
//       },
//     ],
//   },
// };

// const relatedAppointments = [
//   { title: "Follow-up: Diabetes Care", type: "Appointment", date: "Jun 24, 2025", href: "/patient/appointments/apt-002", icon: "📅" },
//   { title: "Annual Physical Exam", type: "Appointment", date: "Jun 13, 2025", href: "/patient/appointments/apt-001", icon: "📅" },
// ];

// const relatedReports = [
//   { title: "HbA1c Lab Results", type: "Lab Report", date: "Apr 22, 2025", href: "/patient/reports/rpt-005", icon: "🔬" },
//   { title: "Complete Blood Count", type: "Lab Report", date: "Jun 2, 2025", href: "/patient/reports/rpt-001", icon: "🩸" },
// ];

// export default function PrescriptionDetail() {
//   const params = useParams();
//   const id = params.id as string;
//   const rx = prescriptionData[id] || prescriptionData["rx-001"];

//   return (
//     <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
//       <Link
//         href="/patient/prescriptions"
//         className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-primary transition-colors mb-4"
//       >
//         <span>←</span>
//         <span>Back to Prescriptions</span>
//       </Link>

//       {/* Prescription Summary Hero */}
//       <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-6 sm:p-8 text-on-primary shadow-xl mb-6">
//         <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-card/5" />
//         <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-card/5" />
//         <div className="relative">
//           <div className="flex items-start gap-4">
//             <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-card/15 text-2xl">
//               💊
//             </span>
//             <div className="flex-1 min-w-0">
//               <div className="flex items-center gap-2 mb-1">
//                 <span className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Prescription</span>
//                 <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300 border border-emerald-400/30">
//                   {rx.status}
//                 </span>
//               </div>
//               <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">{rx.purpose}</h1>
//               <p className="mt-1 text-on-primary/70 text-sm">{rx.doctor} · Issued {rx.issueDate}</p>
//             </div>
//           </div>
//           <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
//             <div>
//               <p className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Prescription ID</p>
//               <p className="text-sm font-semibold mt-0.5">{rx.id}</p>
//             </div>
//             <div>
//               <p className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Issued</p>
//               <p className="text-sm font-semibold mt-0.5">{rx.issueDate}</p>
//             </div>
//             <div>
//               <p className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Duration</p>
//               <p className="text-sm font-semibold mt-0.5">{rx.duration}</p>
//             </div>
//             <div>
//               <p className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Medications</p>
//               <p className="text-sm font-semibold mt-0.5">{rx.medications.length}</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Main content */}
//         <div className="lg:col-span-2 space-y-6">
//           {/* Medication List */}
//           <SectionCard title="Medications" subtitle="Prescribed medicines">
//             <div className="space-y-3">
//               {rx.medications.map((med) => (
//                 <MedicationItemCard key={med.name} {...med} />
//               ))}
//             </div>
//           </SectionCard>

//           {/* Treatment Instructions */}
//           <SectionCard title="Treatment Instructions" subtitle="How to take your medication">
//             <div className="rounded-xl bg-card-muted border border-border p-4">
//               <div className="flex items-start gap-2 mb-3">
//                 <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary text-on-primary text-[10px]">!</span>
//                 <p className="text-xs font-semibold text-text-primary">Follow these guidelines carefully</p>
//               </div>
//               <p className="text-sm text-text-secondary leading-relaxed">{rx.treatmentInstructions}</p>
//             </div>
//           </SectionCard>
//         </div>

//         {/* Sidebar */}
//         <div className="space-y-6">
//           {/* Actions */}
//           <div className="space-y-2">
//             <button className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-medium text-on-primary hover:bg-primary-hover transition-colors shadow-md">
//               Download Prescription
//             </button>
//             <button className="w-full rounded-xl border border-border-strong px-5 py-3 text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors">
//               Request Refill
//             </button>
//             <button className="w-full rounded-xl border border-border-strong px-5 py-3 text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors">
//               Set Reminder
//             </button>
//           </div>

//           {/* Refill Information */}
//           <SectionCard title="Refill Information" subtitle="Refill status and schedule">
//             <div className="space-y-3">
//               {rx.refills.map((refill) => (
//                 <RefillCard key={refill.medication} {...refill} />
//               ))}
//             </div>
//           </SectionCard>

//           {/* Related Appointment */}
//           <SectionCard title="Related Appointment" subtitle="Visit linked to this prescription">
//             <div className="space-y-2">
//               {relatedAppointments.map((apt) => (
//                 <RelatedRecordCard key={apt.title} {...apt} />
//               ))}
//             </div>
//           </SectionCard>

//           {/* Related Reports */}
//           <SectionCard title="Related Reports" subtitle="Diagnostics connected to this prescription">
//             <div className="space-y-2">
//               {relatedReports.map((r) => (
//                 <RelatedRecordCard key={r.title} {...r} />
//               ))}
//             </div>
//           </SectionCard>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Download,
  FileText,
  LoaderCircle,
  Printer,
} from "lucide-react";

import {
  getPrescriptionDetails,
  type PrescriptionDetails,
} from "@/services/prescriptions";

// Replace with your project's actual patient-auth/profile hook.
// import { usePatientProfile } from "@/services/patient-auth";

function formatDate(value?: string | null) {
  if (!value) return "—";

  const date = new Date(`${value.slice(0, 10)}T00:00:00`);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function Detail({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
        {label}
      </p>
      <p className="mt-1 break-words text-sm font-medium text-slate-900">
        {value || "—"}
      </p>
    </div>
  );
}

export default function PrescriptionDocumentPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const [patientId, setPatientId] = useState<number | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);

  const [prescription, setPrescription] = useState<PrescriptionDetails | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        setError("Please sign in again to view this prescription.");
        return;
      }

      const user = JSON.parse(storedUser);
      const id = Number(user.patient_id);

      if (user.UserType !== "patient" || !Number.isInteger(id) || id <= 0) {
        setError(
          "Unable to identify your patient profile. Please sign in again.",
        );
        return;
      }

      setPatientId(id);
    } catch (err) {
      console.error("Unable to read stored patient user:", err);
      setError("Unable to read your patient profile. Please sign in again.");
    } finally {
      setProfileLoading(false);
    }
  }, []);

  useEffect(() => {
    if (profileLoading) return;

    if (!patientId || !params.id) {
      setLoading(false);

      // Preserve any more specific error from the localStorage effect.
      setError(
        (current) =>
          current || "Unable to load the prescription. Please sign in again.",
      );

      return;
    }

    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const data = await getPrescriptionDetails(patientId, params.id);

        if (!cancelled) {
          setPrescription(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load this prescription.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [patientId, profileLoading, params.id]);

  
function downloadPrescription() {
  const element = document.getElementById("prescription-document");

  if (!element) {
    console.error('Could not find "#prescription-document".');
    return;
  }

  // Open the print window directly from the button click.
  const printWindow = window.open("", "_blank");

  if (!printWindow) {
    alert("Please allow pop-ups to print or save your prescription.");
    return;
  }

  // Copy the existing page styles to preserve its appearance.
  const styles = Array.from(
    document.querySelectorAll('link[rel="stylesheet"], style')
  )
    .map((node) => node.outerHTML)
    .join("\n");

  printWindow.document.open();
  printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <base href="${document.baseURI}" />
        <title>Prescription</title>
        ${styles}

        <style>
          @page {
            size: A4;
            margin: 12mm;
          }

          html,
          body {
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            height: auto !important;
            min-height: 0 !important;
            overflow: visible !important;
            background: #fff !important;
          }

          body {
            display: block !important;
          }

          #prescription-document {
            position: static !important;
            display: block !important;
            width: 100% !important;
            max-width: none !important;
            height: auto !important;
            min-height: 0 !important;
            margin: 0 !important;
            overflow: visible !important;
            border: 0 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            transform: none !important;
          }

          #prescription-document .overflow-x-auto {
            overflow: visible !important;
          }

          #prescription-document table {
            width: 100% !important;
            min-width: 0 !important;
            table-layout: fixed;
            border-collapse: collapse;
          }

          #prescription-document th,
          #prescription-document td {
            overflow-wrap: anywhere;
          }

          #prescription-document,
          #prescription-document * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          @media print {
            html,
            body {
              height: auto !important;
              overflow: visible !important;
            }
          }
        </style>
      </head>

      <body>
        ${element.outerHTML}
      </body>
    </html>
  `);

  printWindow.document.close();

  // Wait for stylesheets, fonts, and images before printing.
  const waitForStyles = Array.from(
    printWindow.document.querySelectorAll<HTMLLinkElement>(
      'link[rel="stylesheet"]'
    )
  ).map(
    (link) =>
      new Promise<void>((resolve) => {
        if (link.sheet) {
          resolve();
          return;
        }

        link.addEventListener("load", () => resolve(), { once: true });
        link.addEventListener("error", () => resolve(), { once: true });

        // Avoid waiting indefinitely if a stylesheet fails.
        window.setTimeout(() => resolve(), 5000);
      })
  );

  const waitForImages = Array.from(
    printWindow.document.images
  ).map(async (img) => {
    if (!img.complete) {
      await new Promise<void>((resolve) => {
        img.addEventListener("load", () => resolve(), { once: true });
        img.addEventListener("error", () => resolve(), { once: true });
      });
    }

    if (typeof img.decode === "function") {
      await img.decode().catch(() => undefined);
    }
  });

  Promise.all([
    ...waitForStyles,
    ...waitForImages,
    printWindow.document.fonts.ready,
  ])
    .then(() => {
      if (printWindow.closed) return;

      printWindow.focus();
      printWindow.print();
    })
    .catch((error) => {
      console.error("Unable to prepare prescription for printing:", error);
    });

  // Close the temporary window after printing or cancelling.
  printWindow.addEventListener("afterprint", () => {
    printWindow.close();
  });
}


  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center gap-3 text-sm text-slate-500">
        <LoaderCircle className="h-5 w-5 animate-spin" />
        Loading prescription…
      </div>
    );
  }

  if (error || !prescription) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <button
          type="button"
          onClick={() => router.push("/patient/prescriptions")}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to prescriptions
        </button>

        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700"
        >
          {error || "Prescription not found."}
        </div>
      </div>
    );
  }

  const facilityAddress = [
    prescription.facility_address,
    prescription.facility_city,
    prescription.facility_state,
    prescription.facility_pin_code,
  ]
    .filter(Boolean)
    .join(", ");

  const patientAddress = [
    prescription.patient_address,
    prescription.patient_city,
    prescription.patient_state,
    prescription.patient_pin_code,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="min-h-screen bg-slate-50 px-3 py-5 sm:px-6 sm:py-8 print:min-h-0 print:bg-white print:p-0">
      <div className="mx-auto max-w-4xl">
        {/* Screen controls — hidden in the PDF/print output */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <button
            type="button"
            onClick={() => router.push("/patient/prescriptions")}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          <button
            type="button"
            onClick={downloadPrescription}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
          >
            <Download className="h-4 w-4" />
            Download / Print PDF
          </button>
        </div>

        {/* Printable prescription document */}
        <article
          id="prescription-document"
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm print:overflow-visible print:rounded-none print:border-0 print:shadow-none"
        >
          {/* Clinic masthead */}
          <header className="border-b-4 border-blue-700 px-5 py-6 sm:px-9 sm:py-8 print:px-0 print:py-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-4">
                {prescription.facility_logo_url ? (
                  <img
                    src={prescription.facility_logo_url}
                    alt={`${prescription.facility_name} logo`}
                    className="h-16 w-16 shrink-0 rounded-xl border border-slate-100 object-contain p-1 sm:h-20 sm:w-20"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 sm:h-20 sm:w-20">
                    <FileText className="h-8 w-8" />
                  </div>
                )}

                <div className="min-w-0">
                  <h1 className="break-words text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                    {prescription.facility_name || "Healthcare Facility"}
                  </h1>

                  {facilityAddress && (
                    <p className="mt-1 text-xs leading-5 text-slate-600 sm:text-sm">
                      {facilityAddress}
                    </p>
                  )}

                  {prescription.facility_phone && (
                    <p className="mt-1 text-xs text-slate-600">
                      Phone: {prescription.facility_phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="shrink-0 sm:text-right">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                  E-Prescription
                </p>
                <p className="mt-2 text-xs text-slate-500">Prescription no.</p>
                <p className="break-all text-sm font-semibold text-slate-900">
                  {prescription.prescription_no || `RX-${prescription.id}`}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Issued {formatDate(prescription.issue_date)}
                </p>
              </div>
            </div>
          </header>

          <div className="space-y-7 px-5 py-6 sm:px-9 sm:py-8 print:space-y-5 print:px-0 print:py-6">
            {/* Doctor and patient information */}
            <section>
              <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-blue-800">
                Prescriber
              </h2>

              <div className="grid grid-cols-1 gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2 print:bg-white print:p-0">
                <Detail label="Doctor" value={prescription.doctor_name} />
                <Detail
                  label="Specialty"
                  value={prescription.doctor_specialty}
                />
              </div>
            </section>

            <section>
              <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-blue-800">
                Patient information
              </h2>

              <div className="grid grid-cols-1 gap-x-6 gap-y-4 rounded-xl border border-slate-200 p-4 sm:grid-cols-2 print:p-3">
                <Detail
                  label="Patient name"
                  value={prescription.patient_name}
                />
                <Detail
                  label="Date of birth"
                  value={formatDate(prescription.patient_dob)}
                />
                <Detail label="Gender" value={prescription.patient_gender} />
                <Detail label="Phone" value={prescription.patient_phone} />
                {patientAddress && (
                  <div className="sm:col-span-2">
                    <Detail label="Address" value={patientAddress} />
                  </div>
                )}
              </div>
            </section>

            {/* Diagnosis */}
            {prescription.diagnosis && (
              <section>
                <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-blue-800">
                  Diagnosis / Clinical assessment
                </h2>
                <p className="whitespace-pre-wrap rounded-xl border border-slate-200 p-4 text-sm leading-6 text-slate-800">
                  {prescription.diagnosis}
                </p>
              </section>
            )}

            {/* Medication list */}
            <section>
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-blue-800">
                  Prescribed medication
                </h2>
                <span className="text-xs text-slate-500">
                  {prescription.items.length} item
                  {prescription.items.length === 1 ? "" : "s"}
                </span>
              </div>

              {prescription.items.length === 0 ? (
                <p className="rounded-xl border border-slate-200 p-4 text-sm text-slate-600">
                  No medication details were recorded for this prescription.
                </p>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                    <thead className="bg-blue-50 print:bg-slate-100">
                      <tr>
                        <th className="px-3 py-3 font-semibold text-slate-800">
                          Medicine
                        </th>
                        <th className="px-3 py-3 font-semibold text-slate-800">
                          Dosage
                        </th>
                        <th className="px-3 py-3 font-semibold text-slate-800">
                          Frequency
                        </th>
                        <th className="px-3 py-3 font-semibold text-slate-800">
                          Duration
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {prescription.items.map((item, index) => (
                        <tr
                          key={item.id}
                          className={
                            index < prescription.items.length - 1
                              ? "border-b border-slate-200"
                              : ""
                          }
                        >
                          <td className="px-3 py-4 align-top font-semibold text-slate-900">
                            {item.medicine_name}
                            {item.instructions && (
                              <p className="mt-1 max-w-xs whitespace-normal text-xs font-normal leading-5 text-slate-600">
                                Instructions: {item.instructions}
                              </p>
                            )}
                          </td>
                          <td className="px-3 py-4 align-top text-slate-700">
                            {item.dosage || "—"}
                          </td>
                          <td className="px-3 py-4 align-top text-slate-700">
                            {item.frequency || "—"}
                          </td>
                          <td className="px-3 py-4 align-top text-slate-700">
                            {item.duration_days
                              ? `${item.duration_days} days`
                              : "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {/* Additional notes */}
            {prescription.notes && (
              <section>
                <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-blue-800">
                  Additional instructions / notes
                </h2>
                <p className="whitespace-pre-wrap rounded-xl border border-slate-200 p-4 text-sm leading-6 text-slate-800">
                  {prescription.notes}
                </p>
              </section>
            )}

            {/* Footer */}
            <footer className="border-t border-slate-200 pt-5">
              <p className="text-xs leading-5 text-slate-600">
                This document reflects the prescription information recorded by
                the healthcare provider. Follow your prescriber's directions and
                contact the clinic if you need clarification.
              </p>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs text-slate-500">Prescription date</p>
                  <p className="mt-1 text-sm font-medium text-slate-900">
                    {formatDate(prescription.issue_date)}
                  </p>
                </div>

                <div className="sm:min-w-56 sm:text-right">
                  <div className="mb-2 h-8 border-b border-dashed border-slate-300" />
                  <p className="text-sm font-semibold text-slate-900">
                    {prescription.doctor_name || "Prescribing doctor"}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Prescriber</p>
                </div>
              </div>

              <p className="mt-6 text-center text-[10px] text-slate-400">
                Electronically displayed copy · Prescription ID:{" "}
                {prescription.id}
              </p>
            </footer>
          </div>
        </article>

        <div className="mt-4 flex justify-center print:hidden">
          <button
            type="button"
            onClick={downloadPrescription}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <Printer className="h-4 w-4" />
            Print or save a PDF copy
          </button>
        </div>
      </div>

      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 12mm;
          }

          html,
          body {
            background: #fff !important;
            min-height: 0 !important;
            height: auto !important;
            overflow: visible !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          /* Hide all page content by default. */
          body.printing-prescription * {
            visibility: hidden !important;
          }

          /* Show only the prescription and its contents. */
          body.printing-prescription #prescription-document,
          body.printing-prescription #prescription-document * {
            visibility: visible !important;
          }

          /* Remove screen layout constraints from the prescription. */
          body.printing-prescription #prescription-document {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            max-width: none !important;
            height: auto !important;
            margin: 0 !important;
            overflow: visible !important;
            border: 0 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
          }

          /* Keep the document's print colors and responsive layout. */
          #prescription-document,
          #prescription-document * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          #prescription-document .overflow-x-auto {
            overflow: visible !important;
          }

          #prescription-document table {
            width: 100% !important;
            min-width: 0 !important;
            border-collapse: collapse !important;
          }

          #prescription-document tr,
          #prescription-document section,
          #prescription-document footer {
            break-inside: avoid;
          }
        }
      `}</style>
    </div>
  );
}
