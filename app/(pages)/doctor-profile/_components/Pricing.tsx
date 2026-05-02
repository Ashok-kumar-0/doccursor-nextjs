"use client"
import React from 'react'

export default function Pricing(){
  return (
    <div className="card">
								<div className="card-body">
									<h4 className="card-title">Pricing</h4>
									
									<div className="row custom_price_cont" id="custom_price_cont">
										<div className="col-md-4">
											<input type="text" className="form-control" id="custom_rating_input" name="custom_rating_count" placeholder="20"/>
											<small className="form-text text-muted">Fees for your Appointment.</small>
										</div>
									</div>
									
								</div>
							</div>
  );
}

