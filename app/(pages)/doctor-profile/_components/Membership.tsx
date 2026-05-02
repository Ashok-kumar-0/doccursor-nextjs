"use client";

import { useState } from "react";

type MembershipType = {
  membership: string;
};

export default function Membership() {
  const [memberships, setMemberships] = useState<MembershipType[]>([
    { membership: "" },
  ]);

  const addMembership = () => {
    setMemberships([...memberships, { membership: "" }]);
  };

  const handleChange = (
    index: number,
    value: string
  ) => {
    const updated = [...memberships];
    updated[index].membership = value;
    setMemberships(updated);
  };

  const removeMembership = (index: number) => {
    setMemberships(memberships.filter((_, i) => i !== index));
  };

  return (
    <div className="card">
      <div className="card-body">
        <h4 className="card-title">Memberships</h4>

        <div className="membership-info">
          {memberships.map((item, index) => (
            <div className="row form-row membership-cont" key={index}>
              
              <div className="col-12 col-md-10 col-lg-5">
                <div className="form-group">
                  <label>Memberships</label>
                  <input
                    type="text"
                    className="form-control"
                    value={item.membership}
                    onChange={(e) =>
                      handleChange(index, e.target.value)
                    }
                  />
                </div>
              </div>

              {/* Delete Button */}
              {memberships.length > 1 && (
                <div className="col-12 col-md-2 col-lg-2">
                  <label className="d-md-block d-sm-none d-none">&nbsp;</label>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => removeMembership(index)}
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
            className="add-membership"
            onClick={(e) => {
              e.preventDefault();
              addMembership();
            }}
          >
            <i className="fa fa-plus-circle"></i> Add More
          </a>
        </div>
      </div>
    </div>
  );
}