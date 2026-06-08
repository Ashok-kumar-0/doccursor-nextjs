"use client";

import { useState, useEffect } from "react";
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
  const [country] = useState<LocationType>({
    id: 101, // India ID in react-country-state-city
    name: "India",
  });

  const [state, setState] = useState<LocationType | null>(null);
  const [city, setCity] = useState<LocationType | null>(null);

  useEffect(() => {
    setFormData((prev: any) => ({
      ...prev,
      country: "India",
    }));
  }, [setFormData]);

  return (
    <>
      {/* Country */}
      <div className="col-md-4 mb-3">
        <label>Country</label>

        <CountrySelect
          value={country as any}
          disabled={true}
          onChange={() => {}}
          placeHolder="India"
        />

        {errors?.country && (
          <span className="text-danger small">{errors.country}</span>
        )}
      </div>

      {/* State */}
      <div className="col-md-4 mb-3">
        <label>State</label>

        <StateSelect
          countryid={country.id}
          value={state as any}
          onChange={(e: any) => {
            setState(e);
            setCity(null);

            setFormData((prev: any) => ({
              ...prev,
              country: "India",
              state: e?.name || "",
              city: "",
            }));
          }}
          placeHolder="Select State"
        />

        {errors?.state && (
          <span className="text-danger small">{errors.state}</span>
        )}
      </div>

      {/* City */}
      <div className="col-md-4 mb-3">
        <label>City</label>

        <CitySelect
          countryid={country.id}
          stateid={state?.id || 0}
          value={city as any}
          disabled={!state}
          onChange={(e: any) => {
            setCity(e);

            setFormData((prev: any) => ({
              ...prev,
              country: "India",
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