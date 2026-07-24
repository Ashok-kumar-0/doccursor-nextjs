import api from "@/lib/api";

export type MasterItem = {
  id: number;
  name: string;
  code?: string;
};

export type DoctorOnboardingPayload = {
  doctor: Record<string, any>;
  profile: Record<string, any> | null;
  registration: Record<string, any> | null;
  qualifications: Array<Record<string, any>>;
  specialities: Array<Record<string, any>>;
  languages: Array<Record<string, any>>;
  fees: Array<Record<string, any>>;
  bank: Record<string, any> | null;
  documents: Array<Record<string, any>>;
  organizations: Array<Record<string, any>>;
  history: Array<Record<string, any>>;
  completion_percentage: number;
  approval_problems: string[];
};

export async function fetchDoctorOnboardingMasterData(
  doctorId: number,
) {
  const response = await api.get(
    "/api/doctor-onboarding/master-data",
    {
      params: {
        doctor_id: doctorId,
      },
    },
  );

  return response.data.data as {
    medical_councils: MasterItem[];
    specialities: MasterItem[];
    languages: MasterItem[];
    consultation_types: Array<{
      value: string;
      label: string;
    }>;
  };
}

export async function fetchMyDoctorOnboarding(
  doctorId: number,
) {
  const response = await api.get(
    "/api/doctor-onboarding",
    {
      params: {
        doctor_id: doctorId,
      },
    },
  );

  return response.data.data as DoctorOnboardingPayload;
}

export async function saveMyDoctorOnboarding(
  doctorId: number,
  payload: Record<string, unknown>,
) {
  const response = await api.put(
    "/api/doctor-onboarding",
    {
      ...payload,
      doctor_id: doctorId,
    },
  );

  return response.data;
}

export async function uploadDoctorDocument(
  doctorId: number,
  formData: FormData,
) {
  formData.set("doctor_id", String(doctorId));

  const response = await api.post(
    "/api/doctor-onboarding/documents",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data;
}

export async function submitDoctorOnboarding(
  doctorId: number,
  message?: string,
) {
  const response = await api.post(
    "/api/doctor-onboarding/submit",
    {
      doctor_id: doctorId,
      message,
    },
  );

  return response.data;
}