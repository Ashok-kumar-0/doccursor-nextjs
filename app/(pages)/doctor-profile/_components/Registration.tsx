"use client";

import { useState } from "react";

type RegistrationType = {
  registration: string;
  year: string;
};

export default function Registrations() {
  const [registrations, setRegistrations] = useState<RegistrationType[]>([
    { registration: "", year: "" },
  ]);

  const addRegistration = () => {
    setRegistrations([
      ...registrations,
      { registration: "", year: "" },
    ]);
  };

  const handleChange = (
    index: number,
    field: keyof RegistrationType,
    value: string
  ) => {
    const updated = [...registrations];
    updated[index][field] = value;
    setRegistrations(updated);
  };

  const removeRegistration = (index: number) => {
    setRegistrations(registrations.filter((_, i) => i !== index));
  };

  return (
    <div className="card">
      <div className="card-body">
        <h4 className="card-title">Registrations</h4>

        <div className="registrations-info">
          {registrations.map((item, index) => (
            <div className="row form-row reg-cont" key={index}>
              
              <div className="col-12 col-md-5">
                <div className="form-group">
                  <label>Registrations</label>
                  <input
                    type="text"
                    className="form-control"
                    value={item.registration}
                    onChange={(e) =>
                      handleChange(index, "registration", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="col-12 col-md-5">
                <div className="form-group">
                  <label>Year</label>
                  <input
                    type="text"
                    className="form-control"
                    value={item.year}
                    onChange={(e) =>
                      handleChange(index, "year", e.target.value)
                    }
                  />
                </div>
              </div>

              {/* Delete Button */}
              {registrations.length > 1 && (
                <div className="col-12 col-md-2">
                  <label className="d-md-block d-sm-none d-none">&nbsp;</label>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => removeRegistration(index)}
                  >
                    <i className="far fa-trash-alt"></i>
                  </button>
                </div>
              )}

            </div>
          ))}
        </div>

        {/* Add More */}
        <div className="add-more">
          <a
            href="#"
            className="add-reg"
            onClick={(e) => {
              e.preventDefault();
              addRegistration();
            }}
          >
            <i className="fa fa-plus-circle"></i> Add More
          </a>
        </div>
      </div>
    </div>
  );
}