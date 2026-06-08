"use client";

import { useState } from "react";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/material_blue.css";

export default function DOBPicker() {
  const [dob, setDob] = useState<Date[]>([]);

  return (
    
<>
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
        placeholder="DOB"
      />
      {/* {errors.name && <span className="text-danger small">{errors.name}</span>} */}
    </>
  );
}
