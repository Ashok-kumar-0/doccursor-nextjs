import React, { Suspense } from "react";
import Link from "next/link";
import CheckoutForm from "./_components/CheckoutForm";
import CheckoutSidebar from "./_components/CheckoutSidebar";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <>
      <div className="breadcrumb-bar">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-md-12 col-12">

              <nav
                aria-label="breadcrumb"
                className="page-breadcrumb"
              >
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href="/">Home</Link>
                  </li>

                  <li
                    className="breadcrumb-item active"
                    aria-current="page"
                  >
                    Checkout
                  </li>
                </ol>
              </nav>

              <h2 className="breadcrumb-title">
                Checkout
              </h2>

            </div>
          </div>
        </div>
      </div>

      <div className="content">
        <div className="container">
          <div className="row">

            <CheckoutForm />

            {/* FIXED HERE */}
            <Suspense fallback={<div className="col-md-5 col-lg-4">Loading...</div>}>
              <CheckoutSidebar />
            </Suspense>

          </div>
        </div>
      </div>
    </>
  );
}