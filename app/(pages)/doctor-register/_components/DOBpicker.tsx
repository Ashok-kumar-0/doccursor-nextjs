"use client";

import { useState } from "react";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/material_blue.css";

export default function DOBPicker() {
  const [dob, setDob] = useState<Date[]>([]);

  return (
    <div className="col-md-6 mb-3">
      <label className="form-label mb-2">DOB</label>

      <Flatpickr
        value={dob}
        name="dob"
        options={{
          dateFormat: "d/m/Y",
          altInput: true,
          altFormat: "d/m/Y",
          maxDate: "today",
          disableMobile: true,
          allowInput: true,
        }}
        onChange={(selectedDates) => {
          setDob(selectedDates);
        }}
        className="form-control custom-flatpickr"
        placeholder="DD/MM/YYYY"
      />
      {/* {errors.name && <span className="text-danger small">{errors.name}</span>} */}
    </div>
  );
}
