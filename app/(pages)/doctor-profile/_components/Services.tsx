"use client";

import React, { useState, KeyboardEvent } from "react";

export default function Services() {
  const [services, setServices] = useState<string[]>(["Tooth cleaning"]);
  const [specialist, setSpecialist] = useState<string[]>([
    "Children Care",
    "Dental Care",
  ]);

  const handleKeyDown = (
    e: KeyboardEvent<HTMLInputElement>,
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const value = e.currentTarget.value.trim();

      if (value && !list.includes(value)) {
        setList([...list, value]);
      }

      e.currentTarget.value = "";
    }

    // Backspace delete last tag
    if (e.key === "Backspace" && !e.currentTarget.value) {
      setList(list.slice(0, -1));
    }
  };

  const removeTag = (
    index: number,
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setList(list.filter((_, i) => i !== index));
  };

  const renderTags = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>
  ) => (
    <div className="input-tags bootstrap-tagsinput form-control d-flex flex-wrap gap-2">
      {list.map((tag, index) => (
        <span key={index} className="badge tag">
          {tag}
          <span
            style={{ marginLeft: 6, cursor: "pointer" }}
            onClick={() => removeTag(index, list, setList)}
          >
            ×
          </span>
        </span>
      ))}

      <input
        type="text"
        className="border-0 flex-grow-1"
        style={{ outline: "none", minWidth: "120px" }}
        onKeyDown={(e) => handleKeyDown(e, list, setList)}
        placeholder="Type and press enter"
      />
    </div>
  );

  return (
    <div className="card services-card">
      <div className="card-body">
        <h4 className="card-title">Services and Specialization</h4>

        {/* Services */}
        <div className="form-group">
          <label>Services</label>
          {renderTags(services, setServices)}
          <small className="form-text text-muted">
            Note : Type & Press enter to add new services
          </small>
        </div>

        {/* Specialization */}
        <div className="form-group mb-0">
          <label>Specialization</label>
          {renderTags(specialist, setSpecialist)}
          <small className="form-text text-muted">
            Note : Type & Press enter to add new specialization
          </small>
        </div>
      </div>
    </div>
  );
}