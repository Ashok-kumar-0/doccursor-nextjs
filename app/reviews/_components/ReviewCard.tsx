"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function ReviewCard() {
    return (
        <>
            <div className="doc-review review-listing">
                <ul className="comments-list">
                    <li>
                        <div className="comment">
                            <Image
                                className="avatar rounded-circle"
                                alt="User Image"
                                src="/assets/img/patients/patient.jpg"
                                height={48}
                                width={48}
                            />
                            <div className="comment-body">
                                <div className="meta-data">
                                    <span className="comment-author">
                                        Richard Wilson
                                    </span>
                                    <span className="comment-date">
                                        Reviewed 2 Days ago
                                    </span>
                                    <div className="review-count rating">
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star"></i>
                                    </div>
                                </div>
                                <p className="recommended">
                                    <i className="far fa-thumbs-up"></i> I
                                    recommend the doctor
                                </p>
                                <p className="comment-content">
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipisicing elit, sed do eiusmod tempor
                                    incididunt ut labore et dolore magna aliqua.
                                    Ut enim ad minim veniam, quis nostrud
                                    exercitation. Curabitur non nulla sit amet
                                    nisl tempus
                                </p>
                                <div className="comment-reply">
                                    <Link className="comment-btn" href="#">
                                        <i className="fas fa-reply"></i> Reply
                                    </Link>
                                    <p className="recommend-btn">
                                        <span>Recommend?</span>
                                        <Link href="#" className="like-btn">
                                            <i className="far fa-thumbs-up"></i>{" "}
                                            Yes
                                        </Link>
                                        <Link href="#" className="dislike-btn">
                                            <i className="far fa-thumbs-down"></i>{" "}
                                            No
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>

                        <ul className="comments-reply">
                            <li>
                                <div className="comment">
                                    <Image
                                        className="avatar rounded-circle"
                                        alt="User Image"
                                        src="/assets/img/doctors/doctor-thumb-02.jpg"
                                        height={48}
                                        width={48}
                                    />
                                    <div className="comment-body">
                                        <div className="meta-data">
                                            <span className="comment-author">
                                                Dr. Darren Elder
                                            </span>
                                            <span className="comment-date">
                                                Reviewed 3 Days ago
                                            </span>
                                        </div>
                                        <p className="comment-content">
                                            Lorem ipsum dolor sit amet,
                                            consectetur adipisicing elit, sed do
                                            eiusmod tempor incididunt ut labore
                                            et dolore magna aliqua. Ut enim ad
                                            minim veniam. Curabitur non nulla
                                            sit amet nisl tempus
                                        </p>
                                        <div className="comment-reply">
                                            <Link className="comment-btn" href="#">
                                                <i className="fas fa-reply"></i>{" "}
                                                Reply
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </li>

                    <li>
                        <div className="comment">
                            <Image
                                className="avatar rounded-circle"
                                alt="User Image"
                                src="/assets/img/patients/patient2.jpg"
                                height={48}
                                width={48}
                            />
                            <div className="comment-body">
                                <div className="meta-data">
                                    <span className="comment-author">
                                        Travis Trimble
                                    </span>
                                    <span className="comment-date">
                                        Reviewed 4 Days ago
                                    </span>
                                    <div className="review-count rating">
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                    </div>
                                </div>
                                <p className="comment-content">
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipisicing elit, sed do eiusmod tempor
                                    incididunt ut labore et dolore magna aliqua.
                                    Ut enim ad minim veniam, quis nostrud
                                    exercitation. Curabitur non nulla sit amet
                                    nisl tempus
                                </p>
                                <div className="comment-reply">
                                    <Link className="comment-btn" href="#">
                                        <i className="fas fa-reply"></i> Reply
                                    </Link>
                                    <p className="recommend-btn">
                                        <span>Recommend?</span>
                                        <Link href="#" className="like-btn">
                                            <i className="far fa-thumbs-up"></i>{" "}
                                            Yes
                                        </Link>
                                        <Link href="#" className="dislike-btn">
                                            <i className="far fa-thumbs-down"></i>{" "}
                                            No
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </li>

                    <li>
                        <div className="comment">
                            <Image
                                className="avatar rounded-circle"
                                alt="User Image"
                                src="/assets/img/patients/patient3.jpg"
                                height={48}
                                width={48}
                            />
                            <div className="comment-body">
                                <div className="meta-data">
                                    <span className="comment-author">
                                        Carl Kelly
                                    </span>
                                    <span className="comment-date">
                                        Reviewed 5 Days ago
                                    </span>
                                    <div className="review-count rating">
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                    </div>
                                </div>
                                <p className="comment-content">
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipisicing elit, sed do eiusmod tempor
                                    incididunt ut labore et dolore magna aliqua.
                                    Ut enim ad minim veniam, quis nostrud
                                    exercitation. Curabitur non nulla sit amet
                                    nisl tempus
                                </p>
                                <div className="comment-reply">
                                    <Link className="comment-btn" href="#">
                                        <i className="fas fa-reply"></i> Reply
                                    </Link>
                                    <p className="recommend-btn">
                                        <span>Recommend?</span>
                                        <Link href="#" className="like-btn">
                                            <i className="far fa-thumbs-up"></i>{" "}
                                            Yes
                                        </Link>
                                        <Link href="#" className="dislike-btn">
                                            <i className="far fa-thumbs-down"></i>{" "}
                                            No
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </li>

                    <li>
                        <div className="comment">
                            <Image
                                className="avatar rounded-circle"
                                alt="User Image"
                                src="/assets/img/patients/patient4.jpg"
                                height={48}
                                width={48}
                            />
                            <div className="comment-body">
                                <div className="meta-data">
                                    <span className="comment-author">
                                        Michelle Fairfax
                                    </span>
                                    <span className="comment-date">
                                        Reviewed 6 Days ago
                                    </span>
                                    <div className="review-count rating">
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                    </div>
                                </div>
                                <p className="comment-content">
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipisicing elit, sed do eiusmod tempor
                                    incididunt ut labore et dolore magna aliqua.
                                    Ut enim ad minim veniam, quis nostrud
                                    exercitation. Curabitur non nulla sit amet
                                    nisl tempus
                                </p>
                                <div className="comment-reply">
                                    <Link className="comment-btn" href="#">
                                        <i className="fas fa-reply"></i> Reply
                                    </Link>
                                    <p className="recommend-btn">
                                        <span>Recommend?</span>
                                        <Link href="#" className="like-btn">
                                            <i className="far fa-thumbs-up"></i>{" "}
                                            Yes
                                        </Link>
                                        <Link href="#" className="dislike-btn">
                                            <i className="far fa-thumbs-down"></i>{" "}
                                            No
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </li>

                    <li>
                        <div className="comment">
                            <Image
                                className="avatar rounded-circle"
                                alt="User Image"
                                src="/assets/img/patients/patient5.jpg"
                                height={48}
                                width={48}
                            />
                            <div className="comment-body">
                                <div className="meta-data">
                                    <span className="comment-author">
                                        Gina Moore
                                    </span>
                                    <span className="comment-date">
                                        Reviewed 1 Week ago
                                    </span>
                                    <div className="review-count rating">
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                    </div>
                                </div>
                                <p className="comment-content">
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipisicing elit, sed do eiusmod tempor
                                    incididunt ut labore et dolore magna aliqua.
                                    Ut enim ad minim veniam, quis nostrud
                                    exercitation. Curabitur non nulla sit amet
                                    nisl tempus
                                </p>
                                <div className="comment-reply">
                                    <Link className="comment-btn" href="#">
                                        <i className="fas fa-reply"></i> Reply
                                    </Link>
                                    <p className="recommend-btn">
                                        <span>Recommend?</span>
                                        <Link href="#" className="like-btn">
                                            <i className="far fa-thumbs-up"></i>{" "}
                                            Yes
                                        </Link>
                                        <Link href="#" className="dislike-btn">
                                            <i className="far fa-thumbs-down"></i>{" "}
                                            No
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </li>

                    <li>
                        <div className="comment">
                            <Image
                                className="avatar rounded-circle"
                                alt="User Image"
                                src="/assets/img/patients/patient9.jpg"
                                height={48}
                                width={48}
                            />
                            <div className="comment-body">
                                <div className="meta-data">
                                    <span className="comment-author">
                                        Walter Roberson
                                    </span>
                                    <span className="comment-date">
                                        Reviewed 1 Week ago
                                    </span>
                                    <div className="review-count rating">
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                    </div>
                                </div>
                                <p className="comment-content">
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipisicing elit, sed do eiusmod tempor
                                    incididunt ut labore et dolore magna aliqua.
                                    Ut enim ad minim veniam, quis nostrud
                                    exercitation. Curabitur non nulla sit amet
                                    nisl tempus
                                </p>
                                <div className="comment-reply">
                                    <Link className="comment-btn" href="#">
                                        <i className="fas fa-reply"></i> Reply
                                    </Link>
                                    <p className="recommend-btn">
                                        <span>Recommend?</span>
                                        <Link href="#" className="like-btn">
                                            <i className="far fa-thumbs-up"></i>{" "}
                                            Yes
                                        </Link>
                                        <Link href="#" className="dislike-btn">
                                            <i className="far fa-thumbs-down"></i>{" "}
                                            No
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </li>

                    <li>
                        <div className="comment">
                            <Image
                                className="avatar rounded-circle"
                                alt="User Image"
                                src="/assets/img/patients/patient8.jpg"
                                height={48}
                                width={48}
                            />
                            <div className="comment-body">
                                <div className="meta-data">
                                    <span className="comment-author">
                                        Daniel Griffing
                                    </span>
                                    <span className="comment-date">
                                        Reviewed on 1 Nov 2019
                                    </span>
                                    <div className="review-count rating">
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                        <i className="fas fa-star filled"></i>
                                    </div>
                                </div>
                                <p className="comment-content">
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipisicing elit, sed do eiusmod tempor
                                    incididunt ut labore et dolore magna aliqua.
                                    Ut enim ad minim veniam, quis nostrud
                                    exercitation. Curabitur non nulla sit amet
                                    nisl tempus
                                </p>
                                <div className="comment-reply">
                                    <Link className="comment-btn" href="#">
                                        <i className="fas fa-reply"></i> Reply
                                    </Link>
                                    <p className="recommend-btn">
                                        <span>Recommend?</span>
                                        <Link href="#" className="like-btn">
                                            <i className="far fa-thumbs-up"></i>{" "}
                                            Yes
                                        </Link>
                                        <Link href="#" className="dislike-btn">
                                            <i className="far fa-thumbs-down"></i>{" "}
                                            No
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
        </>
    );
}
