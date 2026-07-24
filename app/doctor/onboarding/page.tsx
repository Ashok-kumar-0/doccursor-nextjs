"use client";

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import Swal from "sweetalert2";
import {
  fetchDoctorOnboardingMasterData,
  fetchMyDoctorOnboarding,
  saveMyDoctorOnboarding,
  submitDoctorOnboarding,
  uploadDoctorDocument,
  type DoctorOnboardingPayload,
  type MasterItem,
} from "@/services/doctorOnboarding";

type QualificationForm = {
  qualification_name: string;
  specialization_name: string;
  institution_name: string;
  university_name: string;
  completion_year: string;
};

type LanguageForm = {
  language_id: number;
  proficiency: "basic" | "conversational" | "fluent" | "native";
};
type FeeForm = {
  consultation_type: "online" | "physical" | "home";
  consultation_fee: string;
  follow_up_fee: string;
  follow_up_valid_days: string;
  duration_minutes: string;
};

type FormState = {
  first_name: string;
  last_name: string;
  phone: string;
  gender: "male" | "female" | "other";
  dob: string;
  bio: string;
  address: string;
  city: string;
  state: string;
  country: string;
  pin_code: string;
  registration: {
    medical_council_id: string;
    registration_number: string;
    registration_date: string;
    valid_from: string;
    valid_until: string;
  };
  qualifications: QualificationForm[];
  speciality_ids: number[];
  primary_speciality_id: string;
  languages: LanguageForm[];
  fees: FeeForm[];
  bank: {
    account_holder_name: string;
    bank_name: string;
    account_number: string;
    ifsc_code: string;
    branch_name: string;
    account_type: "savings" | "current";
  };
};

const emptyQualification: QualificationForm = {
  qualification_name: "",
  specialization_name: "",
  institution_name: "",
  university_name: "",
  completion_year: "",
};

const initialState: FormState = {
  first_name: "",
  last_name: "",
  phone: "",
  gender: "male",
  dob: "",
  bio: "",
  address: "",
  city: "",
  state: "",
  country: "India",
  pin_code: "",
  registration: {
    medical_council_id: "",
    registration_number: "",
    registration_date: "",
    valid_from: "",
    valid_until: "",
  },
  qualifications: [{ ...emptyQualification }],
  speciality_ids: [],
  primary_speciality_id: "",
  languages: [],
  fees: [
    {
      consultation_type: "online",
      consultation_fee: "",
      follow_up_fee: "",
      follow_up_valid_days: "",
      duration_minutes: "20",
    },
    {
      consultation_type: "physical",
      consultation_fee: "",
      follow_up_fee: "",
      follow_up_valid_days: "",
      duration_minutes: "20",
    },
  ],
  bank: {
    account_holder_name: "",
    bank_name: "",
    account_number: "",
    ifsc_code: "",
    branch_name: "",
    account_type: "savings",
  },
};

const inputClass =
  "mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";
const cardClass = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";
const statusClass: Record<string, string> = {
  approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  submitted: "bg-amber-50 text-amber-700 ring-amber-200",
  under_review: "bg-amber-50 text-amber-700 ring-amber-200",
  changes_requested: "bg-sky-50 text-sky-700 ring-sky-200",
  rejected: "bg-rose-50 text-rose-700 ring-rose-200",
  suspended: "bg-rose-50 text-rose-700 ring-rose-200",
  draft: "bg-slate-50 text-slate-700 ring-slate-200",
};

export default function DoctorOnboardingPage() {
  const [data, setData] = useState<DoctorOnboardingPayload | null>(null);
  const [master, setMaster] = useState<{
    medical_councils: MasterItem[];
    specialities: MasterItem[];
    languages: MasterItem[];
  } | null>(null);
  const [form, setForm] = useState<FormState>(initialState);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [doctorId, setDoctorId] = useState<number | null>(null);

  const isLocked = [
    "submitted",
    "under_review",
    "approved",
    "suspended",
  ].includes(data?.profile?.onboarding_status ?? "draft");
  const status = data?.profile?.onboarding_status ?? "draft";

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        return;
      }

      const user = JSON.parse(storedUser);

      if (user.doctor_id) {
        setDoctorId(Number(user.doctor_id));
      }
    } catch (error) {
      console.error("Unable to read doctor data:", error);
    }
  }, []);

  const hydrateForm = (payload: DoctorOnboardingPayload) => {
    const doctor = payload.doctor;
    const registration = payload.registration;
    setForm({
      first_name: doctor.first_name ?? "",
      last_name: doctor.last_name ?? "",
      phone: doctor.phone ?? "",
      gender: doctor.gender ?? "male",
      dob: doctor.dob ?? "",
      bio: doctor.bio ?? "",
      address: doctor.address ?? "",
      city: doctor.city ?? "",
      state: doctor.state ?? "",
      country: doctor.country ?? "India",
      pin_code: doctor.pin_code ?? "",
      registration: {
        medical_council_id: registration?.medical_council_id
          ? String(registration.medical_council_id)
          : "",
        registration_number:
          registration?.registration_number ?? doctor.registration_number ?? "",
        registration_date: registration?.registration_date ?? "",
        valid_from: registration?.valid_from ?? "",
        valid_until: registration?.valid_until ?? "",
      },
      qualifications: payload.qualifications.length
        ? payload.qualifications.map((q) => ({
            qualification_name: q.qualification_name ?? "",
            specialization_name: q.specialization_name ?? "",
            institution_name: q.institution_name ?? "",
            university_name: q.university_name ?? "",
            completion_year: q.completion_year ? String(q.completion_year) : "",
          }))
        : [{ ...emptyQualification }],
      speciality_ids: payload.specialities.map((s) => Number(s.speciality_id)),
      primary_speciality_id: payload.specialities.find((s) => s.is_primary)
        ?.speciality_id
        ? String(payload.specialities.find((s) => s.is_primary)?.speciality_id)
        : "",
      languages: payload.languages.map((l) => ({
        language_id: Number(l.language_id),
        proficiency: l.proficiency,
      })),
      fees: payload.fees.length
        ? payload.fees.map((f) => ({
            consultation_type: f.consultation_type,
            consultation_fee: String(f.consultation_fee ?? ""),
            follow_up_fee:
              f.follow_up_fee == null ? "" : String(f.follow_up_fee),
            follow_up_valid_days:
              f.follow_up_valid_days == null
                ? ""
                : String(f.follow_up_valid_days),
            duration_minutes: String(f.duration_minutes ?? 20),
          }))
        : initialState.fees,
      bank: {
        account_holder_name: payload.bank?.account_holder_name ?? "",
        bank_name: payload.bank?.bank_name ?? "",
        account_number: "",
        ifsc_code: payload.bank?.ifsc_code ?? "",
        branch_name: payload.bank?.branch_name ?? "",
        account_type: payload.bank?.account_type ?? "savings",
      },
    });
  };

  const load = async () => {
    try {
      if (!doctorId) return;
      setLoading(true);
      const [masterData, payload] = await Promise.all([
        fetchDoctorOnboardingMasterData(doctorId),
        fetchMyDoctorOnboarding(doctorId),
      ]);
      setMaster(masterData);
      setData(payload);
      hydrateForm(payload);
    } catch (error: any) {
      Swal.fire(
        "Unable to load onboarding",
        error?.response?.data?.message ?? error.message,
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (doctorId) {
      void load();
    }
  }, [doctorId]);

  const completionSections = useMemo(
    () =>
      [
        ["Profile", Boolean(form.first_name && form.last_name && form.phone)],
        [
          "Registration",
          Boolean(
            form.registration.medical_council_id &&
            form.registration.registration_number,
          ),
        ],
        [
          "Qualifications",
          Boolean(form.qualifications.some((q) => q.qualification_name)),
        ],
        [
          "Specialities",
          Boolean(form.speciality_ids.length && form.primary_speciality_id),
        ],
        ["Languages", Boolean(form.languages.length)],
        [
          "Fees",
          Boolean(form.fees.some((f) => Number(f.consultation_fee) > 0)),
        ],
        [
          "Bank",
          Boolean(
            form.bank.account_holder_name &&
            form.bank.bank_name &&
            form.bank.ifsc_code &&
            (form.bank.account_number || data?.bank),
          ),
        ],
        [
          "Documents",
          Boolean(
            data?.documents?.length &&
            data.documents.some(
              (d) => d.document_type === "degree_certificate",
            ) &&
            data.documents.some((d) => d.document_type === "government_id") &&
            data.documents.some((d) => d.document_type === "profile_image"),
          ),
        ],
      ] as const,
    [form, data],
  );

  const setField = (key: keyof FormState, value: any) =>
    setForm((current) => ({ ...current, [key]: value }));
  const handleBasic = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => setField(event.target.name as keyof FormState, event.target.value);

  const handleSave = async (event: FormEvent) => {
    event.preventDefault();
    if (isLocked) return;
    try {
      setSaving(true);
      setErrors({});
      const payload = {
        ...form,
        registration: {
          ...form.registration,
          medical_council_id: Number(form.registration.medical_council_id),
        },
        primary_speciality_id: Number(form.primary_speciality_id),
        qualifications: form.qualifications.map((q) => ({
          ...q,
          completion_year: q.completion_year ? Number(q.completion_year) : null,
        })),
        fees: form.fees
          .filter((f) => Number(f.consultation_fee) > 0)
          .map((f) => ({
            ...f,
            consultation_fee: Number(f.consultation_fee),
            follow_up_fee: f.follow_up_fee ? Number(f.follow_up_fee) : null,
            follow_up_valid_days: f.follow_up_valid_days
              ? Number(f.follow_up_valid_days)
              : null,
            duration_minutes: Number(f.duration_minutes),
          })),
      };
      if (!doctorId) return;

      const response = await saveMyDoctorOnboarding(doctorId, payload);
      setData(response.data);
      hydrateForm(response.data);
      Swal.fire(
        "Saved",
        "Your onboarding information has been saved.",
        "success",
      );
    } catch (error: any) {
      setErrors(error?.response?.data?.errors ?? {});
      Swal.fire(
        "Please review the form",
        error?.response?.data?.message ?? error.message,
        "error",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleUpload = async (type: string, file: File | null) => {
    if (!file || isLocked) return;
    try {
      setUploading(type);
      const payload = new FormData();
      payload.append("document_type", type);
      payload.append(
        "document_name",
        type.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      );
      payload.append("file", file);
      if (!doctorId) return;

      await uploadDoctorDocument(doctorId, payload);
      await load();
      Swal.fire("Uploaded", "Document uploaded for verification.", "success");
    } catch (error: any) {
      Swal.fire(
        "Upload failed",
        error?.response?.data?.message ?? error.message,
        "error",
      );
    } finally {
      setUploading(null);
    }
  };

  const handleSubmit = async () => {
    const result = await Swal.fire({
      title: "Submit for verification?",
      text: "You will not be able to edit the application while it is under review.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Submit application",
    });
    if (!result.isConfirmed) return;
    try {
      if (!doctorId) return;

      await submitDoctorOnboarding(doctorId);
      await load();
      Swal.fire(
        "Submitted",
        "Your application is now with the verification team.",
        "success",
      );
    } catch (error: any) {
      const missing = error?.response?.data?.missing_documents?.join(", ");
      Swal.fire(
        "Cannot submit",
        `${error?.response?.data?.message ?? error.message}${missing ? ` Missing: ${missing}` : ""}`,
        "error",
      );
    }
  };

  if (loading || !master || !data) {
    return (
      <main className="min-h-screen bg-slate-50 p-6">
        <div className="mx-auto max-w-7xl animate-pulse space-y-4">
          <div className="h-28 rounded-2xl bg-white" />
          <div className="h-96 rounded-2xl bg-white" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-5">
        <section
          className={`${cardClass} flex flex-col gap-4 md:flex-row md:items-center md:justify-between`}
        >
          <div>
            <p className="text-sm font-semibold text-blue-600">
              Doctor verification
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              Complete your professional onboarding
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-600">
              Provide registration, qualifications, languages, fees, settlement
              details and supporting documents. Doccursor reviews these details
              before your profile becomes searchable.
            </p>
          </div>
          <div className="min-w-52">
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-bold capitalize ring-1 ${statusClass[status] ?? statusClass.draft}`}
            >
              {status.replaceAll("_", " ")}
            </span>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span>Completion</span>
              <strong>{data.completion_percentage}%</strong>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-blue-600"
                style={{ width: `${data.completion_percentage}%` }}
              />
            </div>
          </div>
        </section>

        {data.profile?.admin_notes && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <strong>Verification team note:</strong> {data.profile.admin_notes}
          </div>
        )}
        {isLocked && status !== "changes_requested" && (
          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
            Your application is locked while it is{" "}
            <strong>{status.replaceAll("_", " ")}</strong>.
          </div>
        )}

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
          <form onSubmit={handleSave} className="space-y-5">
            <section className={cardClass}>
              <h2 className="text-lg font-bold">
                Personal and practice profile
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {[
                  ["first_name", "First name"],
                  ["last_name", "Last name"],
                  ["phone", "Mobile number"],
                  ["dob", "Date of birth"],
                ].map(([name, label]) => (
                  <label key={name} className="text-sm font-semibold">
                    {label}
                    <input
                      disabled={isLocked}
                      type={name === "dob" ? "date" : "text"}
                      name={name}
                      value={(form as any)[name]}
                      onChange={handleBasic}
                      className={inputClass}
                    />
                  </label>
                ))}
                <label className="text-sm font-semibold">
                  Gender
                  <select
                    disabled={isLocked}
                    name="gender"
                    value={form.gender}
                    onChange={handleBasic}
                    className={inputClass}
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </label>
                {[
                  ["city", "City"],
                  ["state", "State"],
                  ["pin_code", "PIN code"],
                ].map(([name, label]) => (
                  <label key={name} className="text-sm font-semibold">
                    {label}
                    <input
                      disabled={isLocked}
                      name={name}
                      value={(form as any)[name]}
                      onChange={handleBasic}
                      className={inputClass}
                    />
                  </label>
                ))}
              </div>
              <label className="mt-4 block text-sm font-semibold">
                Address
                <input
                  disabled={isLocked}
                  name="address"
                  value={form.address}
                  onChange={handleBasic}
                  className={inputClass}
                />
              </label>
              <label className="mt-4 block text-sm font-semibold">
                Professional biography
                <textarea
                  disabled={isLocked}
                  name="bio"
                  value={form.bio}
                  onChange={handleBasic}
                  className={`${inputClass} min-h-28`}
                />
              </label>
            </section>

            <section className={cardClass}>
              <h2 className="text-lg font-bold">Medical registration</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <label className="text-sm font-semibold">
                  Medical council
                  <select
                    disabled={isLocked}
                    value={form.registration.medical_council_id}
                    onChange={(e) =>
                      setForm((c) => ({
                        ...c,
                        registration: {
                          ...c.registration,
                          medical_council_id: e.target.value,
                        },
                      }))
                    }
                    className={inputClass}
                  >
                    <option value="">Select council</option>
                    {master.medical_councils.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-sm font-semibold">
                  Registration number
                  <input
                    disabled={isLocked}
                    value={form.registration.registration_number}
                    onChange={(e) =>
                      setForm((c) => ({
                        ...c,
                        registration: {
                          ...c.registration,
                          registration_number: e.target.value,
                        },
                      }))
                    }
                    className={inputClass}
                  />
                </label>
                {[
                  ["registration_date", "Registration date"],
                  ["valid_from", "Valid from"],
                  ["valid_until", "Valid until"],
                ].map(([key, label]) => (
                  <label key={key} className="text-sm font-semibold">
                    {label}
                    <input
                      disabled={isLocked}
                      type="date"
                      value={(form.registration as any)[key]}
                      onChange={(e) =>
                        setForm((c) => ({
                          ...c,
                          registration: {
                            ...c.registration,
                            [key]: e.target.value,
                          },
                        }))
                      }
                      className={inputClass}
                    />
                  </label>
                ))}
              </div>
            </section>

            <section className={cardClass}>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Qualifications</h2>
                <button
                  disabled={isLocked}
                  type="button"
                  className="rounded-lg border border-blue-200 px-3 py-1.5 text-sm font-semibold text-blue-700"
                  onClick={() =>
                    setForm((c) => ({
                      ...c,
                      qualifications: [
                        ...c.qualifications,
                        { ...emptyQualification },
                      ],
                    }))
                  }
                >
                  Add qualification
                </button>
              </div>
              <div className="mt-4 space-y-4">
                {form.qualifications.map((qualification, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <div className="grid gap-3 md:grid-cols-2">
                      {Object.entries({
                        qualification_name: "Qualification",
                        specialization_name: "Specialization",
                        institution_name: "Institution",
                        university_name: "University",
                        completion_year: "Completion year",
                      }).map(([key, label]) => (
                        <label key={key} className="text-sm font-semibold">
                          {label}
                          <input
                            disabled={isLocked}
                            type={key === "completion_year" ? "number" : "text"}
                            value={(qualification as any)[key]}
                            onChange={(e) =>
                              setForm((current) => ({
                                ...current,
                                qualifications: current.qualifications.map(
                                  (q, i) =>
                                    i === index
                                      ? { ...q, [key]: e.target.value }
                                      : q,
                                ),
                              }))
                            }
                            className={inputClass}
                          />
                        </label>
                      ))}
                    </div>
                    {form.qualifications.length > 1 && (
                      <button
                        disabled={isLocked}
                        type="button"
                        className="mt-3 text-sm font-semibold text-rose-600"
                        onClick={() =>
                          setForm((c) => ({
                            ...c,
                            qualifications: c.qualifications.filter(
                              (_, i) => i !== index,
                            ),
                          }))
                        }
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section className={cardClass}>
              <h2 className="text-lg font-bold">Specialities and languages</h2>
              <div className="mt-4 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold">Specialities</h3>
                  <div className="mt-2 space-y-2">
                    {master.specialities.map((item) => (
                      <label
                        key={item.id}
                        className="flex items-center gap-2 text-sm"
                      >
                        <input
                          disabled={isLocked}
                          type="checkbox"
                          checked={form.speciality_ids.includes(item.id)}
                          onChange={(e) =>
                            setForm((c) => ({
                              ...c,
                              speciality_ids: e.target.checked
                                ? [...c.speciality_ids, item.id]
                                : c.speciality_ids.filter(
                                    (id) => id !== item.id,
                                  ),
                              primary_speciality_id:
                                e.target.checked && !c.primary_speciality_id
                                  ? String(item.id)
                                  : c.primary_speciality_id,
                            }))
                          }
                        />
                        {item.name}
                        {form.speciality_ids.includes(item.id) && (
                          <input
                            disabled={isLocked}
                            type="radio"
                            name="primarySpeciality"
                            checked={
                              form.primary_speciality_id === String(item.id)
                            }
                            onChange={() =>
                              setField("primary_speciality_id", String(item.id))
                            }
                            title="Primary speciality"
                          />
                        )}
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Languages</h3>
                  <div className="mt-2 space-y-2">
                    {master.languages.map((item) => {
                      const selected = form.languages.find(
                        (l) => l.language_id === item.id,
                      );
                      return (
                        <div key={item.id} className="flex items-center gap-2">
                          <input
                            disabled={isLocked}
                            type="checkbox"
                            checked={Boolean(selected)}
                            onChange={(e) =>
                              setForm((c) => ({
                                ...c,
                                languages: e.target.checked
                                  ? [
                                      ...c.languages,
                                      {
                                        language_id: item.id,
                                        proficiency: "fluent",
                                      },
                                    ]
                                  : c.languages.filter(
                                      (l) => l.language_id !== item.id,
                                    ),
                              }))
                            }
                          />
                          <span className="min-w-24 text-sm">{item.name}</span>
                          {selected && (
                            <select
                              disabled={isLocked}
                              value={selected.proficiency}
                              onChange={(e) =>
                                setForm((c) => ({
                                  ...c,
                                  languages: c.languages.map((l) =>
                                    l.language_id === item.id
                                      ? {
                                          ...l,
                                          proficiency: e.target
                                            .value as LanguageForm["proficiency"],
                                        }
                                      : l,
                                  ),
                                }))
                              }
                              className="rounded-lg border border-slate-200 px-2 py-1 text-sm"
                            >
                              <option value="basic">Basic</option>
                              <option value="conversational">
                                Conversational
                              </option>
                              <option value="fluent">Fluent</option>
                              <option value="native">Native</option>
                            </select>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            <section className={cardClass}>
              <h2 className="text-lg font-bold">Consultation fees</h2>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                {form.fees.map((fee, index) => (
                  <div
                    key={fee.consultation_type}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <h3 className="font-semibold capitalize">
                      {fee.consultation_type} consultation
                    </h3>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      {Object.entries({
                        consultation_fee: "Fee (₹)",
                        follow_up_fee: "Follow-up fee (₹)",
                        follow_up_valid_days: "Follow-up days",
                        duration_minutes: "Duration (minutes)",
                      }).map(([key, label]) => (
                        <label key={key} className="text-sm font-semibold">
                          {label}
                          <input
                            disabled={isLocked}
                            type="number"
                            min="0"
                            value={(fee as any)[key]}
                            onChange={(e) =>
                              setForm((c) => ({
                                ...c,
                                fees: c.fees.map((f, i) =>
                                  i === index
                                    ? { ...f, [key]: e.target.value }
                                    : f,
                                ),
                              }))
                            }
                            className={inputClass}
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className={cardClass}>
              <h2 className="text-lg font-bold">Settlement bank account</h2>
              <p className="mt-1 text-sm text-slate-500">
                Account number is encrypted by the backend. Leave it blank while
                editing to keep the existing account.
              </p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {Object.entries({
                  account_holder_name: "Account holder",
                  bank_name: "Bank name",
                  account_number: data.bank
                    ? `Account number (${data.bank.masked_account_number})`
                    : "Account number",
                  ifsc_code: "IFSC code",
                  branch_name: "Branch name",
                }).map(([key, label]) => (
                  <label key={key} className="text-sm font-semibold">
                    {label}
                    <input
                      disabled={isLocked}
                      value={(form.bank as any)[key]}
                      onChange={(e) =>
                        setForm((c) => ({
                          ...c,
                          bank: { ...c.bank, [key]: e.target.value },
                        }))
                      }
                      className={inputClass}
                    />
                  </label>
                ))}
                <label className="text-sm font-semibold">
                  Account type
                  <select
                    disabled={isLocked}
                    value={form.bank.account_type}
                    onChange={(e) =>
                      setForm((c) => ({
                        ...c,
                        bank: {
                          ...c.bank,
                          account_type: e.target.value as "savings" | "current",
                        },
                      }))
                    }
                    className={inputClass}
                  >
                    <option value="savings">Savings</option>
                    <option value="current">Current</option>
                  </select>
                </label>
              </div>
            </section>

            <section className={cardClass}>
              <h2 className="text-lg font-bold">Verification documents</h2>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {[
                  "medical_license",
                  "degree_certificate",
                  "government_id",
                  "experience_certificate",
                  "profile_image",
                  "digital_signature",
                ].map((type) => {
                  const existing = data.documents.filter(
                    (d) => d.document_type === type,
                  );
                  return (
                    <div
                      key={type}
                      className="rounded-xl border border-slate-200 p-4"
                    >
                      <div className="font-semibold capitalize">
                        {type.replaceAll("_", " ")}
                      </div>
                      {existing.map((d) => (
                        <div key={d.id} className="mt-2 text-xs">
                          <a
                            target="_blank"
                            href={`${process.env.NEXT_PUBLIC_API_URL}/${d.file_path}`}
                            className="text-blue-600"
                          >
                            {d.file_name}
                          </a>
                          <span className="ml-2 capitalize">
                            {d.verification_status}
                          </span>
                          {d.remarks && (
                            <p className="mt-1 text-rose-600">{d.remarks}</p>
                          )}
                        </div>
                      ))}
                      <label className="mt-3 inline-flex cursor-pointer rounded-lg border border-blue-200 px-3 py-1.5 text-xs font-semibold text-blue-700">
                        {uploading === type ? "Uploading..." : "Upload new"}
                        <input
                          disabled={isLocked || uploading !== null}
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          onChange={(e) =>
                            void handleUpload(type, e.target.files?.[0] ?? null)
                          }
                        />
                      </label>
                    </div>
                  );
                })}
              </div>
            </section>

            {Object.keys(errors).length > 0 && (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
                <strong>Correct these fields:</strong>
                <ul className="mt-2 list-disc pl-5">
                  {Object.entries(errors).flatMap(([key, messages]) =>
                    messages.map((message) => (
                      <li key={`${key}-${message}`}>{message}</li>
                    )),
                  )}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap justify-end gap-3">
              <button
                disabled={isLocked || saving}
                type="submit"
                className="rounded-xl border border-blue-200 bg-white px-5 py-2.5 font-semibold text-blue-700 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save draft"}
              </button>
              <button
                disabled={isLocked || data.completion_percentage < 100}
                type="button"
                onClick={() => void handleSubmit()}
                className="rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white disabled:opacity-50"
              >
                Submit for verification
              </button>
            </div>
          </form>

          <aside className="space-y-5 xl:sticky xl:top-4 xl:self-start">
            <section className={cardClass}>
              <h2 className="font-bold">Completion checklist</h2>
              <div className="mt-3 space-y-2">
                {completionSections.map(([label, complete]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between text-sm"
                  >
                    <span>{label}</span>
                    <span
                      className={
                        complete ? "text-emerald-600" : "text-slate-400"
                      }
                    >
                      {complete ? "Complete" : "Pending"}
                    </span>
                  </div>
                ))}
              </div>
            </section>
            <section className={cardClass}>
              <h2 className="font-bold">Approval readiness</h2>
              {data.approval_problems.length ? (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-amber-700">
                  {data.approval_problems.map((problem) => (
                    <li key={problem}>{problem}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-emerald-700">
                  All required sections are approved.
                </p>
              )}
            </section>
            <section className={cardClass}>
              <h2 className="font-bold">Verification history</h2>
              <div className="mt-3 max-h-96 space-y-3 overflow-y-auto">
                {data.history.map((item) => (
                  <div
                    key={item.id}
                    className="border-l-2 border-blue-200 pl-3 text-sm"
                  >
                    <div className="font-semibold capitalize">
                      {String(item.action).replaceAll("_", " ")}
                    </div>
                    <div className="text-xs text-slate-500">
                      {new Date(item.created_at).toLocaleString()}
                    </div>
                    {item.remarks && (
                      <p className="mt-1 text-xs text-slate-600">
                        {item.remarks}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
