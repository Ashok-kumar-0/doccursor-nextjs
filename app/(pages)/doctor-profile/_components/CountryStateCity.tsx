"use client";

import { useState } from "react";
import { GetCountries } from "react-country-state-city";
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
  const [country, setCountry] = useState<LocationType | null>();
  const [state, setState] = useState<LocationType | null>(null);
  const [city, setCity] = useState<LocationType | null>(null);

  return (
    <>
      {/* Country */}
      <div className="col-md-6">
        <div className="form-group">
          <label className="control-label">Country</label>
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
      </div>

      {/* State */}
      <div className="col-md-6">
        <div className="form-group">
          <label className="control-label">State / Province</label>
          <StateSelect
            countryid={country?.id || 0}
            value={state as any}
            onChange={(e: any) => {
              setState(e);
              setCity(null);
            }}
            placeHolder="Select State"
          />
        </div>
      </div>

      {/* City */}
      <div className="col-md-6">
        <div className="form-group">
          <label className="control-label">City</label>
          <CitySelect
            countryid={country?.id || 0}
            stateid={state?.id || 0}
            value={city as any}
            onChange={(e: any) => setCity(e)}
            placeHolder="Select City"
          />
        </div>
      </div>
    </>
  );
}