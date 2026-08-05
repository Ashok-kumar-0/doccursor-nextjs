"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type DetectedLocation = {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  pincode: string;
  locality: string;
  city: string;
  district: string;
  state: string;
  stateCode: string;
  country: string;
  countryCode: string;
  formattedAddress: string;
};

type BigDataCloudResponse = {
  postcode?: string;
  locality?: string;
  city?: string;
  principalSubdivision?: string;
  principalSubdivisionCode?: string;
  countryName?: string;
  countryCode?: string;
  localityInfo?: {
    administrative?: Array<{
      name?: string;
      description?: string;
      isoCode?: string;
      order?: number;
    }>;
  };
};

type UseCurrentLocationOptions = {
  autoDetect?: boolean;
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
  useSessionCache?: boolean;
  onSuccess?: (location: DetectedLocation) => void | Promise<void>;
  onError?: (message: string) => void;
};

type UseCurrentLocationReturn = {
  location: DetectedLocation | null;
  loading: boolean;
  error: string;
  permissionStatus: PermissionState | "unsupported" | "unknown";
  detectLocation: (forceRefresh?: boolean) => Promise<DetectedLocation | null>;
  clearLocation: () => void;
};

const LOCATION_STORAGE_KEY = "detected-user-location";

function findAdministrativeArea(
  response: BigDataCloudResponse,
  searchTerms: string[],
): string {
  const administrative = response.localityInfo?.administrative ?? [];

  const match = administrative.find((item) => {
    const description = item.description?.toLowerCase() ?? "";

    return searchTerms.some((term) => description.includes(term.toLowerCase()));
  });

  return match?.name?.trim() ?? "";
}

function buildFormattedAddress(parts: Array<string | undefined>): string {
  return Array.from(
    new Set(
      parts
        .map((part) => part?.trim())
        .filter((part): part is string => Boolean(part)),
    ),
  ).join(", ");
}

function getStoredLocation(): DetectedLocation | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const value = sessionStorage.getItem(LOCATION_STORAGE_KEY);

    if (!value) {
      return null;
    }

    return JSON.parse(value) as DetectedLocation;
  } catch {
    return null;
  }
}

function storeLocation(location: DetectedLocation): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    sessionStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(location));
  } catch {
    // Ignore storage errors.
  }
}

function removeStoredLocation(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    sessionStorage.removeItem(LOCATION_STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }
}

function getGeolocationErrorMessage(error: GeolocationPositionError): string {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      return "Location permission was denied. Please enter your PIN code manually.";

    case error.POSITION_UNAVAILABLE:
      return "Your current location is unavailable. Please enter your PIN code manually.";

    case error.TIMEOUT:
      return "Location detection timed out. Please try again or enter your PIN code manually.";

    default:
      return "Unable to detect your current location.";
  }
}

export function useCurrentLocation(
  options: UseCurrentLocationOptions = {},
): UseCurrentLocationReturn {
  const {
    autoDetect = true,
    enableHighAccuracy = true,
    timeout = 15000,
    maximumAge = 300000,
    useSessionCache = true,
    onSuccess,
    onError,
  } = options;

  const [location, setLocation] = useState<DetectedLocation | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [permissionStatus, setPermissionStatus] = useState<
    PermissionState | "unsupported" | "unknown"
  >("unknown");

  const detectionStartedRef = useRef(false);

  const handleError = useCallback(
    (message: string) => {
      setError(message);
      onError?.(message);
    },
    [onError],
  );

  const detectLocation = useCallback(
    async (forceRefresh = false): Promise<DetectedLocation | null> => {
      console.log("detectLocation STARTED", {
        forceRefresh,
        useSessionCache,
      });
      setError("");

      if (typeof window === "undefined") {
        return null;
      }

      if (useSessionCache && !forceRefresh) {
        console.log("Checking session cache...");

        const cachedLocation = getStoredLocation();

        console.log("Cached location:", cachedLocation);

        if (cachedLocation) {
          console.log("Using cached location");

          setLocation(cachedLocation);
          setPermissionStatus("granted");

          await onSuccess?.(cachedLocation);

          return cachedLocation;
        }
      }

      if (!navigator.geolocation) {
        const message = "Location detection is not supported by this browser.";

        setPermissionStatus("unsupported");
        handleError(message);

        return null;
      }

      setLoading(true);

      try {
        const position = await new Promise<GeolocationPosition>(
          (resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
              enableHighAccuracy,
              timeout,
              maximumAge,
            });
          },
        );

        const { latitude, longitude, accuracy } = position.coords;

        const reverseGeocodeUrl = new URL(
          "https://api.bigdatacloud.net/data/reverse-geocode-client",
        );

        reverseGeocodeUrl.searchParams.set("latitude", latitude.toString());

        reverseGeocodeUrl.searchParams.set("longitude", longitude.toString());

        reverseGeocodeUrl.searchParams.set("localityLanguage", "en");

        const response = await fetch(reverseGeocodeUrl.toString(), {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(
            `Reverse geocoding failed with status ${response.status}.`,
          );
        }

        const data = (await response.json()) as BigDataCloudResponse;
console.log("BigDataCloud response:", data);
        const pincode = data.postcode?.trim() ?? "";

        // if (!pincode) {
        //   throw new Error(
        //     "Your location was found, but no PIN code was returned. Please enter it manually.",
        //   );
        // }

        const district =
          findAdministrativeArea(data, ["district", "county"]) || "";

        const city =
          data.city?.trim() ||
          findAdministrativeArea(data, ["city", "municipality"]) ||
          data.locality?.trim() ||
          "";

        const locality = data.locality?.trim() || city;

        const state = data.principalSubdivision?.trim() ?? "";

        const stateCode = data.principalSubdivisionCode?.trim() ?? "";

        const country = data.countryName?.trim() ?? "";

        const countryCode = data.countryCode?.trim() ?? "";

        const formattedAddress = buildFormattedAddress([
          locality,
          city !== locality ? city : "",
          district,
          state,
          pincode,
          country,
        ]);

        const detectedLocation: DetectedLocation = {
          latitude,
          longitude,
          accuracy: Number.isFinite(accuracy) ? accuracy : null,
          pincode,
          locality,
          city,
          district,
          state,
          stateCode,
          country,
          countryCode,
          formattedAddress,
        };

        setLocation(detectedLocation);
        setPermissionStatus("granted");

        if (useSessionCache) {
          storeLocation(detectedLocation);
        }

        await onSuccess?.(detectedLocation);

        return detectedLocation;
      } catch (caughtError) {
        let message = "Unable to detect your current location.";

        if (
          typeof GeolocationPositionError !== "undefined" &&
          caughtError instanceof GeolocationPositionError
        ) {
          message = getGeolocationErrorMessage(caughtError);

          if (caughtError.code === caughtError.PERMISSION_DENIED) {
            setPermissionStatus("denied");
          }
        } else if (caughtError instanceof Error) {
          message = caughtError.message;
        }

        handleError(message);

        return null;
      } finally {
        setLoading(false);
      }
    },
    [
      enableHighAccuracy,
      timeout,
      maximumAge,
      useSessionCache,
      onSuccess,
      handleError,
    ],
  );

  const clearLocation = useCallback(() => {
    setLocation(null);
    setError("");
    removeStoredLocation();
  }, []);

  useEffect(() => {
    if (!autoDetect || detectionStartedRef.current) {
      return;
    }

    detectionStartedRef.current = true;

    void detectLocation();
  }, [autoDetect, detectLocation]);

  useEffect(() => {
    if (typeof navigator === "undefined" || !navigator.permissions?.query) {
      return;
    }

    let permission: PermissionStatus | null = null;

    const checkPermission = async () => {
      try {
        permission = await navigator.permissions.query({
          name: "geolocation",
        });

        setPermissionStatus(permission.state);

        permission.onchange = () => {
          if (permission) {
            setPermissionStatus(permission.state);
          }
        };
      } catch {
        setPermissionStatus("unknown");
      }
    };

    void checkPermission();

    return () => {
      if (permission) {
        permission.onchange = null;
      }
    };
  }, []);

  return {
    location,
    loading,
    error,
    permissionStatus,
    detectLocation,
    clearLocation,
  };
}
