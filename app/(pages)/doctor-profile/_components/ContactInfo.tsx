"use client";
import React from "react";
import LocationFields from "./CountryStateCity";

export default function ContactInfo () {
    return (
        <div className="card contact-card">
            <div className="card-body">
                <h4 className="card-title">Contact Details</h4>
                <div className="row form-row">
                    <div className="col-md-6">
                        <div className="form-group">
                            <label>Address Line 1</label>
                            <input type="text" className="form-control" />
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="form-group">
                            <label className="control-label">
                                Address Line 2
                            </label>
                            <input type="text" className="form-control" />
                        </div>
                    </div>
                    <LocationFields />
                    <div className="col-md-6">
                        <div className="form-group">
                            <label className="control-label">Postal Code</label>
                            <input type="text" className="form-control" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

