"use client";

import React, {
  useCallback,
  useEffect,
  useState,
} from "react";
import api from "@/lib/api";
import SearchFilter from "./_components/SearchFilter";
import DoctorCard from "./_components/DoctorCard";
import type {
  Doctor,
  DoctorPagination,
  DoctorSearchFilters,
} from "./_components/types";
import {
  defaultDoctorFilters,
} from "./_components/types";

type DoctorsApiResponse = {
  status: boolean;
  message: string;
  count: number;
  data: Doctor[];
  pagination: DoctorPagination;
};

export default function DoctorSearchPage() {
  /*
   * `filters` contains the values currently visible
   * in the filter form.
   */
  const [filters, setFilters] =
    useState<DoctorSearchFilters>(
      defaultDoctorFilters,
    );

  /*
   * `appliedFilters` contains the values currently
   * used by the API result.
   *
   * This prevents the API from running on every
   * checkbox or text input change.
   */
  const [appliedFilters, setAppliedFilters] =
    useState<DoctorSearchFilters>(
      defaultDoctorFilters,
    );

  const [doctors, setDoctors] =
    useState<Doctor[]>([]);

  const [pagination, setPagination] =
    useState<DoctorPagination | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const buildDoctorParams = useCallback(
    (
      selectedFilters: DoctorSearchFilters,
      page: number,
    ) => {
      const params: Record<
        string,
        string | number | string[]
      > = {
        page,
        per_page: 12,
        sort_by: selectedFilters.sortBy,
      };

      if (selectedFilters.search.trim()) {
        params.search =
          selectedFilters.search.trim();
      }

      if (selectedFilters.date) {
        params.date = selectedFilters.date;
      }

      if (
        selectedFilters.genders.length > 0
      ) {
        params.gender =
          selectedFilters.genders;
      }

      if (
        selectedFilters.specializations
          .length > 0
      ) {
        params.specialization =
          selectedFilters.specializations;
      }

      if (
        selectedFilters.facilityCodes
          .length > 0
      ) {
        params.facility_code =
          selectedFilters.facilityCodes;
      }

      if (
        selectedFilters.consultationType !==
        "all"
      ) {
        params.consultation_type =
          selectedFilters.consultationType;
      }

      if (selectedFilters.minFee) {
        params.min_fee =
          selectedFilters.minFee;
      }

      if (selectedFilters.maxFee) {
        params.max_fee =
          selectedFilters.maxFee;
      }

      return params;
    },
    [],
  );

  const fetchDoctors = useCallback(
    async (
      selectedFilters: DoctorSearchFilters,
      page = 1,
    ) => {
      try {
        setLoading(true);
        setError(null);

        const response =
          await api.get<DoctorsApiResponse>(
            "/api/doctors",
            {
              params: buildDoctorParams(
                selectedFilters,
                page,
              ),

              /*
               * Axios normally serializes arrays as:
               *
               * gender[]=male&gender[]=female
               */
              paramsSerializer: {
                indexes: false,
              },
            },
          );

        if (!response.data.status) {
          throw new Error(
            response.data.message ??
              "Unable to fetch doctors.",
          );
        }

        setDoctors(
          Array.isArray(response.data.data)
            ? response.data.data
            : [],
        );

        setPagination(
          response.data.pagination ?? null,
        );
      } catch (error: unknown) {
        console.error(
          "Error fetching doctors:",
          error,
        );

        setDoctors([]);
        setPagination(null);

        setError(
          error instanceof Error
            ? error.message
            : "Unable to fetch doctors.",
        );
      } finally {
        setLoading(false);
      }
    },
    [buildDoctorParams],
  );

  /*
   * Initial doctor listing.
   */
  useEffect(() => {
    void fetchDoctors(
      defaultDoctorFilters,
      1,
    );
  }, [fetchDoctors]);

  const handleSearch = () => {
    const nextAppliedFilters = {
      ...filters,
    };

    setAppliedFilters(
      nextAppliedFilters,
    );

    void fetchDoctors(
      nextAppliedFilters,
      1,
    );
  };

  const handleClear = () => {
    const clearedFilters = {
      ...defaultDoctorFilters,
    };

    setFilters(clearedFilters);
    setAppliedFilters(clearedFilters);

    void fetchDoctors(
      clearedFilters,
      1,
    );
  };

  const handlePageChange = (
    page: number,
  ) => {
    if (
      !pagination ||
      page < 1 ||
      page > pagination.last_page ||
      loading
    ) {
      return;
    }

    void fetchDoctors(
      appliedFilters,
      page,
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="content">
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-12 col-lg-4 col-xl-3 theiaStickySidebar">
            <SearchFilter
              filters={filters}
              loading={loading}
              onFiltersChange={setFilters}
              onSearch={handleSearch}
              onClear={handleClear}
            />
          </div>

          <div className="col-md-12 col-lg-8 col-xl-9">
            <DoctorCard
              doctors={doctors}
              loading={loading}
              error={error}
              total={
                pagination?.total ??
                doctors.length
              }
            />

            {pagination &&
              pagination.last_page > 1 &&
              !loading && (
                <nav
                  className="mt-4"
                  aria-label="Doctor results pages"
                >
                  <ul className="pagination justify-content-center">
                    <li
                      className={`page-item ${
                        pagination.current_page <=
                        1
                          ? "disabled"
                          : ""
                      }`}
                    >
                      <button
                        type="button"
                        className="page-link"
                        disabled={
                          pagination.current_page <=
                          1
                        }
                        onClick={() =>
                          handlePageChange(
                            pagination.current_page -
                              1,
                          )
                        }
                      >
                        Previous
                      </button>
                    </li>

                    {Array.from(
                      {
                        length:
                          pagination.last_page,
                      },
                      (_, index) => index + 1,
                    )
                      .filter((pageNumber) => {
                        return (
                          pageNumber === 1 ||
                          pageNumber ===
                            pagination.last_page ||
                          Math.abs(
                            pageNumber -
                              pagination.current_page,
                          ) <= 2
                        );
                      })
                      .map(
                        (
                          pageNumber,
                          index,
                          pages,
                        ) => {
                          const previousPage =
                            pages[index - 1];

                          return (
                            <React.Fragment
                              key={pageNumber}
                            >
                              {previousPage &&
                                pageNumber -
                                  previousPage >
                                  1 && (
                                  <li className="page-item disabled">
                                    <span className="page-link">
                                      …
                                    </span>
                                  </li>
                                )}

                              <li
                                className={`page-item ${
                                  pageNumber ===
                                  pagination.current_page
                                    ? "active"
                                    : ""
                                }`}
                              >
                                <button
                                  type="button"
                                  className="page-link"
                                  onClick={() =>
                                    handlePageChange(
                                      pageNumber,
                                    )
                                  }
                                >
                                  {pageNumber}
                                </button>
                              </li>
                            </React.Fragment>
                          );
                        },
                      )}

                    <li
                      className={`page-item ${
                        pagination.current_page >=
                        pagination.last_page
                          ? "disabled"
                          : ""
                      }`}
                    >
                      <button
                        type="button"
                        className="page-link"
                        disabled={
                          pagination.current_page >=
                          pagination.last_page
                        }
                        onClick={() =>
                          handlePageChange(
                            pagination.current_page +
                              1,
                          )
                        }
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>
              )}
          </div>
        </div>
      </div>
    </div>
  );
}