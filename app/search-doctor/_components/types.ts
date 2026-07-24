export type Doctor = {
  doctor_id: number;
  name: string;
  gender: string | null;
  dob?: string | null;
  specialization: string;
  qualification: string;
  experience: number;

  online_consultation_fee: number | string;
  physical_consultation_fee: number | string;

  consultation_fees?: {
    online: number;
    physical: number;
    currency: string;
  };

  bio: string | null;
  profile_image: string | null;

  facility: {
    facility_code: string | number | null;
    subscriber_code: string | number | null;
    facility_name: string | null;
    phone: string | null;
    city?: string | null;
    address: string | null;
  } | null;

  facilities?: Array<{
    doctor_organization_id?: number;
    facility_code: string | number | null;
    subscriber_code: string | number | null;
    facility_name: string | null;
    phone: string | null;
    city?: string | null;
    address: string | null;
    designation?: string | null;
    availability_type?: string | null;
  }>;

  professional_info: {
    designation: string | null;
    availability_type: string | null;
  };
};

export type DoctorSearchFilters = {
  search: string;
  date: string;
  genders: string[];
  specializations: string[];
  consultationType: "all" | "online" | "physical";
  facilityCodes: string[];
  minFee: string;
  maxFee: string;
  sortBy:
    | "name_asc"
    | "name_desc"
    | "experience_desc"
    | "fee_low_high"
    | "fee_high_low";
};

export type DoctorPagination = {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number | null;
  to: number | null;
};

export const defaultDoctorFilters: DoctorSearchFilters = {
  search: "",
  date: "",
  genders: [],
  specializations: [],
  consultationType: "all",
  facilityCodes: [],
  minFee: "",
  maxFee: "",
  sortBy: "name_asc",
};