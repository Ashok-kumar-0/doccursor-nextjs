"use client";

import { useEffect, useState } from "react";

/** Mirrors the doctor module's pattern (localStorage "user" -> doctor_id),
 *  assuming the patient portal stores the same "user" object with a
 *  patient_id field. Adjust the key below if the patient login stores it
 *  differently. */
export function usePatientId(): string | number | null {
  const [patientId, setPatientId] = useState<string | number | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setPatientId(user.patient_id ?? null);
      } catch {
        setPatientId(null);
      }
    }
  }, []);

  return patientId;
}
