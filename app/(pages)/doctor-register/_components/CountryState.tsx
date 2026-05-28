"use client";

import { useState } from "react";
import {
  CountrySelect,
  StateSelect,
  CitySelect,
} from "react-country-state-city";

import "react-country-state-city/dist/react-country-state-city.css";

type LocationType = {
  id: number;
  name: string;
};

interface LocationFieldsProps {
  formData: any;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  errors?: any;
}

export default function LocationFields({
  formData,
  setFormData,
  errors,
}: LocationFieldsProps) {
  const [country, setCountry] = useState<LocationType | null>(null);

  const [state, setState] = useState<LocationType | null>(null);

  const [city, setCity] = useState<LocationType | null>(null);

  return (
    <>
      {/* Country */}
      <div className="col-md-4 mb-3">
        <label>Country</label>

        <CountrySelect
          value={country as any}
          onChange={(e: any) => {
            setCountry(e);
            setState(null);
            setCity(null);

            setFormData((prev: any) => ({
              ...prev,
              country: e?.name || "",
              state: "",
              city: "",
            }));
          }}
          placeHolder="Select Country"
        />

        {errors?.country && (
          <span className="text-danger small">{errors.country}</span>
        )}
      </div>

      {/* State */}
      <div className="col-md-4 mb-3">
        <label>State</label>

        <StateSelect
          countryid={country?.id || 0}
          value={state as any}
          disabled={!country}
          onChange={(e: any) => {
            setState(e);
            setCity(null);

            setFormData((prev: any) => ({
              ...prev,
              country: country?.name || "",
              state: e?.name || "",
              city: "",
            }));
          }}
          placeHolder={country ? "Select State" : "Select Country First"}
        />

        {errors?.state && (
          <span className="text-danger small">{errors.state}</span>
        )}
      </div>

      {/* City */}
      <div className="col-md-4 mb-3">
        <label>City</label>

        <CitySelect
          countryid={country?.id || 0}
          stateid={state?.id || 0}
          value={city as any}
          disabled={!state}
          onChange={(e: any) => {
            setCity(e);

            setFormData((prev: any) => ({
              ...prev,
              country: country?.name || "",
              state: state?.name || "",
              city: e?.name || "",
            }));
          }}
          placeHolder={state ? "Select City" : "Select State First"}
        />

        {errors?.city && (
          <span className="text-danger small">{errors.city}</span>
        )}
      </div>
    </>
  );
}
