"use client";

import { useEffect, useState } from "react";
import {
  GetCountries,
  GetState,
  GetCity,
} from "react-country-state-city";
import "react-country-state-city/dist/react-country-state-city.css";

type LocationType = {
  id: number;
  name: string;
};

export default function LocationFields() {
  const [countries, setCountries] = useState<LocationType[]>([]);
  const [states, setStates] = useState<LocationType[]>([]);
  const [cities, setCities] = useState<LocationType[]>([]);

  const [country, setCountry] = useState<LocationType | null>(null);
  const [state, setState] = useState<LocationType | null>(null);
  const [city, setCity] = useState<LocationType | null>(null);

  // Load countries
  useEffect(() => {
    GetCountries().then((res) => setCountries(res));
  }, []);

  // Load states when country changes
  useEffect(() => {
    if (country) {
      GetState(country.id).then((res) => setStates(res));
    } else {
      setStates([]);
    }
  }, [country]);

  // Load cities when state changes
  useEffect(() => {
    if (state) {
      GetCity(country?.id || 0, state.id).then((res) =>
        setCities(res)
      );
    } else {
      setCities([]);
    }
  }, [state]);

  return (
    <>
      {/* Country */}
      <div className="col-12 col-md-6">
        <div className="form-group">
          <label>Country</label>
          <select
            className="form-select form-control"
            value={country?.id || ""}
            onChange={(e) => {
              const selected = countries.find(
                (c) => c.id === Number(e.target.value)
              );
              setCountry(selected || null);
              setState(null);
              setCity(null);
            }}
          >
            <option value="">Select Country</option>
            {countries.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* State */}
      <div className="col-12 col-md-6">
        <div className="form-group">
          <label>State / Province</label>
          <select
            className="form-select form-control"
            value={state?.id || ""}
            onChange={(e) => {
              const selected = states.find(
                (s) => s.id === Number(e.target.value)
              );
              setState(selected || null);
              setCity(null);
            }}
            disabled={!country}
          >
            <option value="">Select State</option>
            {states.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* City */}
      <div className="col-12 col-md-6">
        <div className="form-group">
          <label>City</label>
          <select
            className="form-select form-control"
            value={city?.id || ""}
            onChange={(e) => {
              const selected = cities.find(
                (c) => c.id === Number(e.target.value)
              );
              setCity(selected || null);
            }}
            disabled={!state}
          >
            <option value="">Select City</option>
            {cities.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </>
  );
}