"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { InvoiceData } from "./InvoiceData";

export default function InvoicesList() {
  return (
    <>
      <div className="card card-table">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover table-center mb-0">
              <thead>
                <tr>
                  <th>Invoice No</th>
                  <th>Patient</th>
                  <th>Amount</th>
                  <th>Paid On</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {InvoiceData.map((invoice) => (
                  <tr key={invoice.id}>
                    <td>
                      <Link href="/invoice-view">
                        {invoice.invoiceNo}
                      </Link>
                    </td>

                    <td>
                      <h2 className="table-avatar">
                        <Link
                          href="/patient-profile"
                          className="avatar avatar-sm mr-2"
                        >
                          <Image
                            className="avatar-img rounded-circle"
                            src={invoice.image}
                            alt="User Image"
                            width={40}
                            height={40}
                          />
                        </Link>

                        <Link href="/patient-profile">
                          {invoice.patientName}{" "}
                          <span>{invoice.patientId}</span>
                        </Link>
                      </h2>
                    </td>

                    <td>{invoice.amount}</td>

                    <td>{invoice.paidOn}</td>

                    <td className="text-right">
                      <div className="table-action">
                        <Link
                          href="/invoice-view"
                          className="btn btn-sm bg-info-light"
                        >
                          <i className="far fa-eye"></i> View
                        </Link>

                        <button
                          type="button"
                          className="btn btn-sm bg-primary-light ml-2"
                          onClick={() => window.print()}
                        >
                          <i className="fas fa-print"></i> Print
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}