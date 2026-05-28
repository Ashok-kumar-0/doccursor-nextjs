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

export default function LocationFields() {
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
          }}
          placeHolder="Select Country"
        />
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
          }}
          placeHolder="Select State"
        />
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
          }}
          placeHolder="Select City"
        />
      </div>

      <style jsx global>{`
        .stdropdown-container:focus,
        .stdropdown-container *:focus {
          outline: none !important;
          box-shadow: none !important;
        }
      `}</style>
    </>
  );
}
