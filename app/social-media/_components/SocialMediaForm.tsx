"use client";
import React from "react";

export default function SocialMediaForm() {
    return (
        <>
            <div className="card">
								<div className="card-body">
								
									<form>                                                                                           
										<div className="row">
											<div className="col-md-12 col-lg-8">
												<div className="form-group">
													<label>Facebook URL</label>
													<input type="text" className="form-control" />
												</div>
											</div>
										</div>
										<div className="row">
											<div className="col-md-12 col-lg-8">
												<div className="form-group">
													<label>Twitter URL</label>
													<input type="text" className="form-control" />
												</div>
											</div>
										</div>
										<div className="row">
											<div className="col-md-12 col-lg-8">
												<div className="form-group">
													<label>Instagram URL</label>
													<input type="text" className="form-control" />
												</div>
											</div>
										</div>
										<div className="row">
											<div className="col-md-12 col-lg-8">
												<div className="form-group">
													<label>Pinterest URL</label>
													<input type="text" className="form-control" />
												</div>
											</div>
										</div>
										<div className="row">
											<div className="col-md-12 col-lg-8">
												<div className="form-group">
													<label>Linkedin URL</label>
													<input type="text" className="form-control" />
												</div>
											</div>
										</div>
										<div className="row">
											<div className="col-md-12 col-lg-8">
												<div className="form-group">
													<label>Youtube URL</label>
													<input type="text" className="form-control" />
												</div>
											</div>
										</div>
										<div className="submit-section">
											<button type="submit" className="btn btn-primary submit-btn">Save Changes</button>
										</div>
									</form>
									
								</div>
							</div>
        </>
    );
}
