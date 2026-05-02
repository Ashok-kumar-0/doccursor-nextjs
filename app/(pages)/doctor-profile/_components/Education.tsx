"use client";

import { useState } from "react";

type EducationType = {
  degree: string;
  college: string;
  year: string;
};

export default function Education() {
  const [education, setEducation] = useState<EducationType[]>([
    { degree: "", college: "", year: "" },
  ]);

  const addEducation = () => {
    setEducation([...education, { degree: "", college: "", year: "" }]);
  };

  const handleChange = (
    index: number,
    field: keyof EducationType,
    value: string
  ) => {
    const updated = [...education];
    updated[index][field] = value;
    setEducation(updated);
  };

  return (
    <div className="card">
      <div className="card-body">
        <h4 className="card-title">Education</h4>

        <div className="education-info">
          {education.map((item, index) => (
            <div className="row form-row education-cont" key={index}>
              <div className="col-12 col-md-10 col-lg-11">
                <div className="row form-row">
                  
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="form-group">
                      <label>Degree</label>
                      <input
                        type="text"
                        className="form-control"
                        value={item.degree}
                        onChange={(e) =>
                          handleChange(index, "degree", e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="form-group">
                      <label>College/Institute</label>
                      <input
                        type="text"
                        className="form-control"
                        value={item.college}
                        onChange={(e) =>
                          handleChange(index, "college", e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="form-group">
                      <label>Year of Completion</label>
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

                </div>
              </div>

              {/* Delete Button (optional but recommended) */}
              {education.length > 1 && (
                <div className="col-12 col-md-2 col-lg-1">
                  <label className="d-md-block d-sm-none d-none">&nbsp;</label>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() =>
                      setEducation(education.filter((_, i) => i !== index))
                    }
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
            className="add-education"
            onClick={(e) => {
              e.preventDefault();
              addEducation();
            }}
          >
            <i className="fa fa-plus-circle"></i> Add More
          </a>
        </div>
      </div>
    </div>
  );
}