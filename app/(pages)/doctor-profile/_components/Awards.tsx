"use client";

import { useState } from "react";

type AwardType = {
  award: string;
  year: string;
};

export default function Awards() {
  const [awards, setAwards] = useState<AwardType[]>([
    { award: "", year: "" },
  ]);

  const addAward = () => {
    setAwards([...awards, { award: "", year: "" }]);
  };

  const handleChange = (
    index: number,
    field: keyof AwardType,
    value: string
  ) => {
    const updated = [...awards];
    updated[index][field] = value;
    setAwards(updated);
  };

  const removeAward = (index: number) => {
    setAwards(awards.filter((_, i) => i !== index));
  };

  return (
    <div className="card">
      <div className="card-body">
        <h4 className="card-title">Awards</h4>

        <div className="awards-info">
          {awards.map((item, index) => (
            <div className="row form-row awards-cont" key={index}>
              
              <div className="col-12 col-md-5">
                <div className="form-group">
                  <label>Awards</label>
                  <input
                    type="text"
                    className="form-control"
                    value={item.award}
                    onChange={(e) =>
                      handleChange(index, "award", e.target.value)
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
              {awards.length > 1 && (
                <div className="col-12 col-md-2">
                  <label className="d-md-block d-sm-none d-none">&nbsp;</label>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => removeAward(index)}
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
            className="add-award"
            onClick={(e) => {
              e.preventDefault();
              addAward();
            }}
          >
            <i className="fa fa-plus-circle"></i> Add More
          </a>
        </div>
      </div>
    </div>
  );
}