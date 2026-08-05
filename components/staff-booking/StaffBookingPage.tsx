"use client";

import { useCallback, useEffect, useState } from "react";
import Swal from "sweetalert2";
import {
  CareProfessional,
  fetchHomeCareCatalog,
  HomeCareCatalog,
  HomeService,
  HomeServiceCategory,
} from "@/lib/homeCare";
import { StaffHero } from "./StaffHero";
import { StaffDiscovery } from "./StaffDiscovery";
import { AppointmentFlow } from "./AppointmentFlow";
import {
  ConsultationTypesSection,
  PatientReviewsSection,
  StaffCTASection,
  StaffFAQSection,
} from "./StaffExperienceSections";
import { DetectedLocation, useCurrentLocation, } from "@/hooks/useCurrentLocation";

const emptyCatalog: HomeCareCatalog = {
  categories: [],
  services: [],
  professionals: [],
};

export function StaffBookingPage() {
   console.log("StaffBookingPage rendered");
  const [catalog, setCatalog] = useState<HomeCareCatalog>(emptyCatalog);
  const [loading, setLoading] = useState(true);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<HomeService | null>(
    null,
  );
  const [selectedProfessional, setSelectedProfessional] =
    useState<CareProfessional | null>(null);

  const [pincode, setPincode] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [categories, setCategories] = useState<HomeServiceCategory[]>([]);
  const [services, setServices] = useState<HomeService[]>([]);
  const [professionals, setProfessionals] = useState<CareProfessional[]>([]);
  const [catalogLoading, setCatalogLoading] = useState(false);
  const [catalogError, setCatalogError] = useState("");

  const fetchCatalog = useCallback(async (detectedPincode?: string) => {
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiBaseUrl) {
      setCatalogError("NEXT_PUBLIC_API_URL is not configured.");
      return;
    }
    setCatalogLoading(true);
    setCatalogError("");
    try {
      const url = new URL("/api/home-care/catalog", apiBaseUrl);
      if (detectedPincode) {
        url.searchParams.set("pincode", detectedPincode);
      }
      const response = await fetch(url.toString(), {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store",
      });
      const result = await response.json();
      console.log(result,apiBaseUrl);
      if (!response.ok || !result.status) {
        throw new Error(result.message || "Unable to load home-care services.");
      }
      const catalog = result.data as HomeCareCatalog;
      setCategories(catalog.categories ?? []);
      setServices(catalog.services ?? []);
      setProfessionals(catalog.professionals ?? []);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to load home-care services.";
      setCatalogError(message);
    } finally {
      setCatalogLoading(false);
    }
  }, []);

  const handleLocationDetected = useCallback(
    async (detected: DetectedLocation) => {

      console.log("Detected Location:", detected);
    console.log("Pincode:", detected.pincode);
    console.log("Address:", detected.formattedAddress);
    console.log("City:", detected.city);
    console.log("District:", detected.district);
    console.log("State:", detected.state);
    console.log("Country:", detected.country);
    console.log("Latitude:", detected.latitude);
    console.log("Longitude:", detected.longitude);

      setPincode(detected.pincode);
      setAddress(detected.formattedAddress);
      setCity(detected.city);
      setDistrict(detected.district);
      setState(detected.state);
      setCountry(detected.country);
      setLatitude(detected.latitude);
      setLongitude(detected.longitude);
      await fetchCatalog(detected.pincode);
    },
    [fetchCatalog],
  );

  console.log("Before useCurrentLocation");
  const {
    location,
    loading: locationLoading,
    error: locationError,
    permissionStatus,
    detectLocation,
    clearLocation,
  } = useCurrentLocation({
    autoDetect: true,
    useSessionCache: true,
    onSuccess: handleLocationDetected,
  });

  console.log("After useCurrentLocation", {
  location,
  locationLoading,
  locationError,
  permissionStatus,
});

  const loadCatalog = useCallback(async () => {
    setLoading(true);

    try {
      const result = await fetchHomeCareCatalog();
      setCatalog(result);

      setSelectedService((current) => current || result.services[0] || null);
    } catch (error: any) {
      await Swal.fire({
        icon: "error",
        title: "Unable to load home-care services",
        text:
          error?.response?.data?.message ||
          "Please refresh the page and try again.",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCatalog();
  }, [loadCatalog]);

  const openBooking = useCallback(
    (service?: HomeService, professional?: CareProfessional | null) => {
      const resolvedService =
        service ||
        catalog.services.find((item) => item.id === professional?.service_id) ||
        catalog.services[0] ||
        null;

      if (!resolvedService) {
        void Swal.fire({
          icon: "info",
          title: "Services are being prepared",
          text: "No active home-care service is available right now.",
        });
        return;
      }

      setSelectedService(resolvedService);
      setSelectedProfessional(professional || null);
      setBookingOpen(true);
    },
    [catalog.services],
  );

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  console.log(pincode,city,address);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 antialiased selection:bg-brand-500 selection:text-white">
      <main>
        <StaffHero onStartBooking={() => openBooking()} />

        <StaffDiscovery
          catalog={catalog}
          loading={loading}
          onBook={openBooking}
          onRetry={loadCatalog}
        />

        <ConsultationTypesSection onBook={() => openBooking()} />
        <PatientReviewsSection />
        <StaffFAQSection />
        <StaffCTASection onBook={() => openBooking()} />
      </main>

      <AppointmentFlow
        isOpen={bookingOpen}
        catalog={catalog}
        selectedService={selectedService}
        selectedProfessional={selectedProfessional}
        onSelectService={setSelectedService}
        onSelectProfessional={setSelectedProfessional}
        onClose={closeBooking}
      />
    </div>
  );
}
