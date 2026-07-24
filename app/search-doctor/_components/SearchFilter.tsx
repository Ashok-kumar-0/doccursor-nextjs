"use client";

import React, {
  ChangeEvent,
  FormEvent,
  useEffect,
  useState,
} from "react";
import api from "@/lib/api";
import type {  DoctorSearchFilters,} from "./types";

type SelectOption = {
  value: string;
  label: string;
};

type FacilityOption = {
  facility_code: string;
  subscriber_code: string | null;
  facility_name: string;
  address: string | null;
};

type FilterOptions = {
  genders: SelectOption[];
  specializations: SelectOption[];
  consultation_types: SelectOption[];
  facilities: FacilityOption[];
  fee_range: {
    minimum: number;
    maximum: number;
    currency: string;
  };
  sort_options: SelectOption[];
};

type SearchFilterProps = {
  filters: DoctorSearchFilters;
  loading?: boolean;
  onFiltersChange: (filters: DoctorSearchFilters) => void;
  onSearch: () => void;
  onClear: () => void;
};

export default function SearchFilter({
  filters,
  loading = false,
  onFiltersChange,
  onSearch,
  onClear,
}: SearchFilterProps) {
  const [filterOptions, setFilterOptions] =
    useState<FilterOptions | null>(null);

  const [optionsLoading, setOptionsLoading] =
    useState(true);

  const [optionsError, setOptionsError] =
    useState<string | null>(null);

  const [showAllSpecialities, setShowAllSpecialities] =
    useState(false);

  const [showAllFacilities, setShowAllFacilities] =
    useState(false);

  useEffect(() => {
    const fetchFilterOptions = async () => {
      try {
        setOptionsLoading(true);
        setOptionsError(null);

        const response = await api.get(
          "/api/doctors/filter-options",
        );

        if (!response.data.status) {
          throw new Error(
            response.data.message ??
              "Unable to load filters.",
          );
        }

        setFilterOptions(response.data.data);
      } catch (error) {
        console.error(
          "Error fetching doctor filters:",
          error,
        );

        setOptionsError(
          "Unable to load filter options.",
        );
      } finally {
        setOptionsLoading(false);
      }
    };

    void fetchFilterOptions();
  }, []);

  const updateField = <
    K extends keyof DoctorSearchFilters,
  >(
    field: K,
    value: DoctorSearchFilters[K],
  ) => {
    onFiltersChange({
      ...filters,
      [field]: value,
    });
  };

  const handleInputChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;

    onFiltersChange({
      ...filters,
      [name]: value,
    });
  };

  const toggleArrayValue = (
    field:
      | "genders"
      | "specializations"
      | "facilityCodes",
    value: string,
  ) => {
    const currentValues = filters[field];

    const updatedValues = currentValues.includes(value)
      ? currentValues.filter(
          (currentValue) => currentValue !== value,
        )
      : [...currentValues, value];

    updateField(field, updatedValues);
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    onSearch();
  };

  const visibleSpecialities =
    filterOptions?.specializations.slice(
      0,
      showAllSpecialities ? undefined : 6,
    ) ?? [];

  const visibleFacilities =
    filterOptions?.facilities.slice(
      0,
      showAllFacilities ? undefined : 5,
    ) ?? [];

  return (
    <form
      className="card search-filter"
      onSubmit={handleSubmit}
    >
      <div className="card-header d-flex justify-content-between align-items-center">
        <h4 className="card-title mb-0">
          Search Filter
        </h4>

        <button
          type="button"
          className="btn btn-link btn-sm p-0"
          onClick={onClear}
          disabled={loading}
        >
          Clear all
        </button>
      </div>

      <div className="card-body">
        <div className="filter-widget">
          <label
            htmlFor="doctor-search"
            className="form-label"
          >
            Doctor, speciality or hospital
          </label>

          <input
            id="doctor-search"
            name="search"
            type="search"
            className="form-control"
            placeholder="Search doctor or speciality"
            value={filters.search}
            onChange={handleInputChange}
          />
        </div>

        <div className="filter-widget">
          <label
            htmlFor="available-date"
            className="form-label"
          >
            Available date
          </label>

          <input
            id="available-date"
            name="date"
            type="date"
            className="form-control"
            min={new Date()
              .toISOString()
              .split("T")[0]}
            value={filters.date}
            onChange={handleInputChange}
          />
        </div>

        <div className="filter-widget">
          <h4>Consultation Type</h4>

          <label className="custom_check">
            <input
              type="radio"
              name="consultationType"
              value="all"
              checked={
                filters.consultationType === "all"
              }
              onChange={handleInputChange}
            />
            <span className="checkmark" />
            All consultations
          </label>

          {(filterOptions?.consultation_types ?? []).map(
            (option) => (
              <label
                className="custom_check"
                key={option.value}
              >
                <input
                  type="radio"
                  name="consultationType"
                  value={option.value}
                  checked={
                    filters.consultationType ===
                    option.value
                  }
                  onChange={handleInputChange}
                />
                <span className="checkmark" />
                {option.label}
              </label>
            ),
          )}
        </div>

        <div className="filter-widget">
          <h4>Gender</h4>

          {optionsLoading ? (
            <p className="text-muted">
              Loading genders...
            </p>
          ) : (
            (filterOptions?.genders ?? []).map(
              (gender) => (
                <label
                  className="custom_check"
                  key={gender.value}
                >
                  <input
                    type="checkbox"
                    checked={filters.genders.includes(
                      gender.value,
                    )}
                    onChange={() =>
                      toggleArrayValue(
                        "genders",
                        gender.value,
                      )
                    }
                  />
                  <span className="checkmark" />
                  {gender.label} Doctor
                </label>
              ),
            )
          )}
        </div>

        <div className="filter-widget">
          <h4>Select Specialist</h4>

          {optionsLoading ? (
            <p className="text-muted">
              Loading specialities...
            </p>
          ) : (
            <>
              {visibleSpecialities.map(
                (speciality) => (
                  <label
                    className="custom_check"
                    key={speciality.value}
                  >
                    <input
                      type="checkbox"
                      checked={filters.specializations.includes(
                        speciality.value,
                      )}
                      onChange={() =>
                        toggleArrayValue(
                          "specializations",
                          speciality.value,
                        )
                      }
                    />
                    <span className="checkmark" />
                    {speciality.label}
                  </label>
                ),
              )}

              {(filterOptions?.specializations.length ??
                0) > 6 && (
                <button
                  type="button"
                  className="btn btn-link btn-sm px-0"
                  onClick={() =>
                    setShowAllSpecialities(
                      (current) => !current,
                    )
                  }
                >
                  {showAllSpecialities
                    ? "Show less"
                    : "View all specialities"}
                </button>
              )}
            </>
          )}
        </div>

        <div className="filter-widget">
          <h4>Hospital or Clinic</h4>

          {optionsLoading ? (
            <p className="text-muted">
              Loading facilities...
            </p>
          ) : (
            <>
              {visibleFacilities.map((facility) => (
                <label
                  className="custom_check"
                  key={`${facility.subscriber_code ?? ""}-${
                    facility.facility_code
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={filters.facilityCodes.includes(
                      facility.facility_code,
                    )}
                    onChange={() =>
                      toggleArrayValue(
                        "facilityCodes",
                        facility.facility_code,
                      )
                    }
                  />
                  <span className="checkmark" />

                  <span>
                    {facility.facility_name}

                    {facility.address && (
                      <small className="d-block text-muted">
                        {facility.address}
                      </small>
                    )}
                  </span>
                </label>
              ))}

              {(filterOptions?.facilities.length ??
                0) > 5 && (
                <button
                  type="button"
                  className="btn btn-link btn-sm px-0"
                  onClick={() =>
                    setShowAllFacilities(
                      (current) => !current,
                    )
                  }
                >
                  {showAllFacilities
                    ? "Show less"
                    : "View all facilities"}
                </button>
              )}
            </>
          )}
        </div>

        <div className="filter-widget">
          <h4>Consultation Fee</h4>

          <div className="row g-2">
            <div className="col-6">
              <label
                htmlFor="min-fee"
                className="form-label"
              >
                Minimum
              </label>

              <div className="input-group">
                <span className="input-group-text">
                  ₹
                </span>

                <input
                  id="min-fee"
                  name="minFee"
                  type="number"
                  min={0}
                  className="form-control"
                  placeholder={String(
                    filterOptions?.fee_range.minimum ??
                      0,
                  )}
                  value={filters.minFee}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="col-6">
              <label
                htmlFor="max-fee"
                className="form-label"
              >
                Maximum
              </label>

              <div className="input-group">
                <span className="input-group-text">
                  ₹
                </span>

                <input
                  id="max-fee"
                  name="maxFee"
                  type="number"
                  min={0}
                  className="form-control"
                  placeholder={String(
                    filterOptions?.fee_range.maximum ??
                      5000,
                  )}
                  value={filters.maxFee}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="filter-widget">
          <label
            htmlFor="sort-doctors"
            className="form-label"
          >
            Sort by
          </label>

          <select
            id="sort-doctors"
            name="sortBy"
            className="form-select"
            value={filters.sortBy}
            onChange={handleInputChange}
          >
            {(filterOptions?.sort_options ?? []).map(
              (option) => (
                <option
                  value={option.value}
                  key={option.value}
                >
                  {option.label}
                </option>
              ),
            )}
          </select>
        </div>

        {optionsError && (
          <div className="alert alert-warning">
            {optionsError}
          </div>
        )}

        <div className="btn-search">
          <button
            type="submit"
            className="btn btn-block w-100"
            disabled={loading}
          >
            {loading
              ? "Searching..."
              : "Search Doctors"}
          </button>
        </div>
      </div>
    </form>
  );
}