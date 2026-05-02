import Image from "next/image";
import { useEffect } from "react";
import Link from "next/link";

export default function AppointmentList() {
  return (
    <div className="col-md-7 col-lg-8 col-xl-9">
							<div className="appointments">
							
								
								<div className="appointment-list">
									<div className="profile-info-widget">
										<Link href="patient-profile.html" className="booking-doc-img">
											<Image src="/assets/img/patients/patient.jpg" alt="User Image" width={120} height={120} />
										</Link>
										<div className="profile-det-info">
											<h3><Link href="patient-profile.html">Richard Wilson</Link></h3>
											<div className="patient-details">
												<h5><i className="far fa-clock"></i> 14 Nov 2019, 10.00 AM</h5>
												<h5><i className="fas fa-map-marker-alt"></i> Newyork, United States</h5>
												<h5><i className="fas fa-envelope"></i> richard@example.com</h5>
												<h5 className="mb-0"><i className="fas fa-phone"></i> +1 923 782 4575</h5>
											</div>
										</div>
									</div>
									<div className="appointment-action">
										<Link href="#" className="btn btn-sm bg-info-light" data-toggle="modal" data-target="#appt_details">
											<i className="far fa-eye"></i> View
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-success-light">
											<i className="fas fa-check"></i> Accept
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-danger-light">
											<i className="fas fa-times"></i> Cancel
										</Link>
									</div>
								</div>
								
							
								
								<div className="appointment-list">
									<div className="profile-info-widget">
										<Link href="patient-profile.html" className="booking-doc-img">
											<Image src="/assets/img/patients/patient1.jpg" alt="User Image" width={120} height={120} />
										</Link>
										<div className="profile-det-info">
											<h3><Link href="patient-profile.html">Charlene Reed </Link></h3>
											<div className="patient-details">
												<h5><i className="far fa-clock"></i> 12 Nov 2019, 5.00 PM</h5>
												<h5><i className="fas fa-map-marker-alt"></i> North Carolina, United States</h5>
												<h5><i className="fas fa-envelope"></i> charlenereed@example.com</h5>
												<h5 className="mb-0"><i className="fas fa-phone"></i> +1 828 632 9170</h5>
											</div>
										</div>
									</div>
									<div className="appointment-action">
										<Link href="#" className="btn btn-sm bg-info-light" data-toggle="modal" data-target="#appt_details">
											<i className="far fa-eye"></i> View
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-success-light">
											<i className="fas fa-check"></i> Accept
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-danger-light">
											<i className="fas fa-times"></i> Cancel
										</Link>
									</div>
								</div>
								
								
								
								<div className="appointment-list">
									<div className="profile-info-widget">
										<Link href="patient-profile.html" className="booking-doc-img">
											<Image src="/assets/img/patients/patient2.jpg" alt="User Image" width={120} height={120}/>
										</Link>
										<div className="profile-det-info">
											<h3><Link href="patient-profile.html">Travis Trimble</Link></h3>
											
											<div className="patient-details">
												<h5><i className="far fa-clock"></i> 11 Nov 2019, 8.00 PM</h5>
												<h5><i className="fas fa-map-marker-alt"></i> Maine, United States</h5>
												<h5><i className="fas fa-envelope"></i> travistrimble@example.com</h5>
												<h5 className="mb-0"><i className="fas fa-phone"></i> +1 207 729 9974</h5>
											</div>
										</div>
									</div>
									<div className="appointment-action">
										<Link href="#" className="btn btn-sm bg-info-light" data-toggle="modal" data-target="#appt_details">
											<i className="far fa-eye"></i> View
										</Link>
										
										<Link href="javascript:void(0);" className="btn btn-sm bg-success-light">
											<i className="fas fa-check"></i> Accept
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-danger-light">
											<i className="fas fa-times"></i> Cancel
										</Link>
									</div>
								</div>
								
								
								
								<div className="appointment-list">
									<div className="profile-info-widget">
										<Link href="patient-profile.html" className="booking-doc-img">
											<Image src="/assets/img/patients/patient3.jpg" alt="User Image" width={120} height={120}/>
										</Link>
										<div className="profile-det-info">
											<h3><Link href="patient-profile.html">Carl Kelly</Link></h3>
											<div className="patient-details">
												<h5><i className="far fa-clock"></i> 9 Nov 2019, 9.00 AM</h5>
												<h5><i className="fas fa-map-marker-alt"></i> Newyork, United States</h5>
												<h5><i className="fas fa-envelope"></i> carlkelly@example.com</h5>
												<h5 className="mb-0"><i className="fas fa-phone"></i> +1 260 724 7769</h5>
											</div>
										</div>
									</div>
									<div className="appointment-action">
										<Link href="#" className="btn btn-sm bg-info-light" data-toggle="modal" data-target="#appt_details">
											<i className="far fa-eye"></i> View
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-success-light">
											<i className="fas fa-check"></i> Accept
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-danger-light">
											<i className="fas fa-times"></i> Cancel
										</Link>
									</div>
								</div>
								
								
								
								<div className="appointment-list">
									<div className="profile-info-widget">
										<Link href="patient-profile.html" className="booking-doc-img">
											<Image src="/assets/img/patients/patient4.jpg" alt="User Image" width={120} height={120}/>
										</Link>
										<div className="profile-det-info">
											<h3><Link href="patient-profile.html">Michelle Fairfax</Link></h3>
											<div className="patient-details">
												<h5><i className="far fa-clock"></i> 9 Nov 2019, 1.00 PM</h5>
												<h5><i className="fas fa-map-marker-alt"></i> Indiana, United States</h5>
												<h5><i className="fas fa-envelope"></i> michellefairfax@example.com</h5>
												<h5 className="mb-0"><i className="fas fa-phone"></i> +1 504 368 6874</h5>
											</div>
										</div>
									</div>
									<div className="appointment-action">
										<Link href="#" className="btn btn-sm bg-info-light" data-toggle="modal" data-target="#appt_details">
											<i className="far fa-eye"></i> View
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-success-light">
											<i className="fas fa-check"></i> Accept
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-danger-light">
											<i className="fas fa-times"></i> Cancel
										</Link>
									</div>
								</div>
								
								
								
								<div className="appointment-list">
									<div className="profile-info-widget">
										<Link href="patient-profile.html" className="booking-doc-img">
											<Image src="/assets/img/patients/patient5.jpg" alt="User Image" width={120} height={120}/>
										</Link>
										<div className="profile-det-info">
											<h3><Link href="patient-profile.html">Gina Moore</Link></h3>
											<div className="patient-details">
												<h5><i className="far fa-clock"></i> 8 Nov 2019, 3.00 PM</h5>
												<h5><i className="fas fa-map-marker-alt"></i> Florida, United States</h5>
												<h5><i className="fas fa-envelope"></i> ginamoore@example.com</h5>
												<h5 className="mb-0"><i className="fas fa-phone"></i> +1 954 820 7887</h5>
											</div>
										</div>
									</div>
									<div className="appointment-action">
										<Link href="#" className="btn btn-sm bg-info-light" data-toggle="modal" data-target="#appt_details">
											<i className="far fa-eye"></i> View
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-success-light">
											<i className="fas fa-check"></i> Accept
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-danger-light">
											<i className="fas fa-times"></i> Cancel
										</Link>
									</div>
								</div>
								
								
								
								<div className="appointment-list">
									<div className="profile-info-widget">
										<Link href="patient-profile.html" className="booking-doc-img">
											<Image src="/assets/img/patients/patient6.jpg" alt="User Image" width={120} height={120}/>
										</Link>
										<div className="profile-det-info">
											<h3><Link href="patient-profile.html">Elsie Gilley</Link></h3>
											<div className="patient-details">
												<h5><i className="far fa-clock"></i> 6 Nov 2019, 9.00 AM</h5>
												<h5><i className="fas fa-map-marker-alt"></i> Kentucky, United States</h5>
												<h5><i className="fas fa-envelope"></i> elsiegilley@example.com</h5>
												<h5 className="mb-0"><i className="fas fa-phone"></i> +1 315 384 4562</h5>
											</div>
										</div>
									</div>
									<div className="appointment-action">
										<Link href="#" className="btn btn-sm bg-info-light" data-toggle="modal" data-target="#appt_details">
											<i className="far fa-eye"></i> View
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-success-light">
											<i className="fas fa-check"></i> Accept
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-danger-light">
											<i className="fas fa-times"></i> Cancel
										</Link>
									</div>
								</div>
								
								
								
								<div className="appointment-list">
									<div className="profile-info-widget">
										<Link href="patient-profile.html" className="booking-doc-img">
											<Image src="/assets/img/patients/patient7.jpg" alt="User Image" width={120} height={120}/>
										</Link>
										<div className="profile-det-info">
											<h3><Link href="patient-profile.html">Joan Gardner</Link></h3>
											<div className="patient-details">
												<h5><i className="far fa-clock"></i> 5 Nov 2019, 12.00 PM</h5>
												<h5><i className="fas fa-map-marker-alt"></i> California, United States</h5>
												<h5><i className="fas fa-envelope"></i> joangardner@example.com</h5>
												<h5 className="mb-0"><i className="fas fa-phone"></i> +1 707 2202 603</h5>
											</div>
										</div>
									</div>
									<div className="appointment-action">
										<Link href="#" className="btn btn-sm bg-info-light" data-toggle="modal" data-target="#appt_details">
											<i className="far fa-eye"></i> View
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-success-light">
											<i className="fas fa-check"></i> Accept
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-danger-light">
											<i className="fas fa-times"></i> Cancel
										</Link>
									</div>
								</div>
								
								
								
								<div className="appointment-list">
									<div className="profile-info-widget">
										<Link href="patient-profile.html" className="booking-doc-img">
											<Image src="/assets/img/patients/patient8.jpg" alt="User Image" width={120} height={120}/>
										</Link>
										<div className="profile-det-info">
											<h3><Link href="patient-profile.html">Daniel Griffing</Link></h3>
											<div className="patient-details">
												<h5><i className="far fa-clock"></i> 5 Nov 2019, 7.00 PM</h5>
												<h5><i className="fas fa-map-marker-alt"></i> New Jersey, United States</h5>
												<h5><i className="fas fa-envelope"></i> danielgriffing@example.com</h5>
												<h5 className="mb-0"><i className="fas fa-phone"></i> +1 973 773 9497</h5>
											</div>
										</div>
									</div>
									<div className="appointment-action">
										<Link href="#" className="btn btn-sm bg-info-light" data-toggle="modal" data-target="#appt_details">
											<i className="far fa-eye"></i> View
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-success-light">
											<i className="fas fa-check"></i> Accept
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-danger-light">
											<i className="fas fa-times"></i> Cancel
										</Link>
									</div>
								</div>
								
								
								
								<div className="appointment-list">
									<div className="profile-info-widget">
										<Link href="patient-profile.html" className="booking-doc-img">
											<Image src="/assets/img/patients/patient9.jpg" alt="User Image" width={120} height={120}/>
										</Link>
										<div className="profile-det-info">
											<h3><Link href="patient-profile.html">Walter Roberson</Link></h3>
											<div className="patient-details">
												<h5><i className="far fa-clock"></i> 4 Nov 2019, 10.00 AM</h5>
												<h5><i className="fas fa-map-marker-alt"></i> Florida, United States</h5>
												<h5><i className="fas fa-envelope"></i> walterroberson@example.com</h5>
												<h5 className="mb-0"><i className="fas fa-phone"></i> +1 850 358 4445</h5>
											</div>
										</div>
									</div>
									<div className="appointment-action">
										<Link href="#" className="btn btn-sm bg-info-light" data-toggle="modal" data-target="#appt_details">
											<i className="far fa-eye"></i> View
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-success-light">
											<i className="fas fa-check"></i> Accept
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-danger-light">
											<i className="fas fa-times"></i> Cancel
										</Link>
									</div>
								</div>
								
								
								
								<div className="appointment-list">
									<div className="profile-info-widget">
										<Link href="patient-profile.html" className="booking-doc-img">
											<Image src="/assets/img/patients/patient10.jpg" alt="User Image" width={120} height={120}/>
										</Link>
										<div className="profile-det-info">
											<h3><Link href="patient-profile.html">Robert Rhodes</Link></h3>
											<div className="patient-details">
												<h5><i className="far fa-clock"></i> 4 Nov 2019, 11.00 AM</h5>
												<h5><i className="fas fa-map-marker-alt"></i> California, United States</h5>
												<h5><i className="fas fa-envelope"></i> robertrhodes@example.com</h5>
												<h5 className="mb-0"><i className="fas fa-phone"></i> +1 858 259 5285</h5>
											</div>
										</div>
									</div>
									<div className="appointment-action">
										<Link href="#" className="btn btn-sm bg-info-light" data-toggle="modal" data-target="#appt_details">
											<i className="far fa-eye"></i> View
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-success-light">
											<i className="fas fa-check"></i> Accept
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-danger-light">
											<i className="fas fa-times"></i> Cancel
										</Link>
									</div>
								</div>
								
								
								
								<div className="appointment-list">
									<div className="profile-info-widget">
										<Link href="patient-profile.html" className="booking-doc-img">
											<Image src="/assets/img/patients/patient11.jpg" alt="User Image" width={120} height={120}/>
										</Link>
										<div className="profile-det-info">
											<h3><Link href="patient-profile.html">Harry Williams</Link></h3>
											<div className="patient-details">
												<h5><i className="far fa-clock"></i> 3 Nov 2019, 6.00 PM</h5>
												<h5><i className="fas fa-map-marker-alt"></i> Colorado, United States</h5>
												<h5><i className="fas fa-envelope"></i> harrywilliams@example.com</h5>
												<h5 className="mb-0"><i className="fas fa-phone"></i> +1 303 607 7075</h5>
											</div>
										</div>
									</div>
									<div className="appointment-action">
										<Link href="#" className="btn btn-sm bg-info-light" data-toggle="modal" data-target="#appt_details">
											<i className="far fa-eye"></i> View
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-success-light">
											<i className="fas fa-check"></i> Accept
										</Link>
										<Link href="javascript:void(0);" className="btn btn-sm bg-danger-light">
											<i className="fas fa-times"></i> Cancel
										</Link>
									</div>
								</div>
								
								
							</div>
						</div>
  );
}

