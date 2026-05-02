"use client";

import { useState } from "react";

type ExperienceType = {
  hospital: string;
  from: string;
  to: string;
  designation: string;
};

export default function Experience() {
  const [experience, setExperience] = useState<ExperienceType[]>([
    { hospital: "", from: "", to: "", designation: "" },
  ]);

  const addExperience = () => {
    setExperience([
      ...experience,
      { hospital: "", from: "", to: "", designation: "" },
    ]);
  };

  const handleChange = (
    index: number,
    field: keyof ExperienceType,
    value: string
  ) => {
    const updated = [...experience];
    updated[index][field] = value;
    setExperience(updated);
  };

  const removeExperience = (index: number) => {
    setExperience(experience.filter((_, i) => i !== index));
  };

  return (
    <div className="card">
      <div className="card-body">
        <h4 className="card-title">Experience</h4>

        <div className="experience-info">
          {experience.map((item, index) => (
            <div className="row form-row experience-cont" key={index}>
              <div className="col-12 col-md-10 col-lg-11">
                <div className="row form-row">

                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="form-group">
                      <label>Hospital Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={item.hospital}
                        onChange={(e) =>
                          handleChange(index, "hospital", e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="form-group">
                      <label>From</label>
                      <input
                        type="text"
                        className="form-control"
                        value={item.from}
                        onChange={(e) =>
                          handleChange(index, "from", e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="form-group">
                      <label>To</label>
                      <input
                        type="text"
                        className="form-control"
                        value={item.to}
                        onChange={(e) =>
                          handleChange(index, "to", e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="form-group">
                      <label>Designation</label>
                      <input
                        type="text"
                        className="form-control"
                        value={item.designation}
                        onChange={(e) =>
                          handleChange(index, "designation", e.target.value)
                        }
                      />
                    </div>
                  </div>

                </div>
              </div>

              {/* Delete Button */}
              {experience.length > 1 && (
                <div className="col-12 col-md-2 col-lg-1">
                  <label className="d-md-block d-sm-none d-none">&nbsp;</label>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => removeExperience(index)}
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
            className="add-experience"
            onClick={(e) => {
              e.preventDefault();
              addExperience();
            }}
          >
            <i className="fa fa-plus-circle"></i> Add More
          </a>
        </div>
      </div>
    </div>
  );
}