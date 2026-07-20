export type ConsultationType = "Clinic" | "Video" | "Home Visit";

export interface CareStaff {
  id: number;
  slug: string;
  name: string;
  role: string;
  specialty: string;
  qualification: string;
  experience: number;
  rating: number;
  reviews: number;
  languages: string[];
  location: string;
  nextAvailable: string;
  slots: string[];
  consultationTypes: ConsultationType[];
  fee: number;
  imagePosition: string;
  verified: boolean;
  popular?: boolean;
  bio: string;
}

export const SPECIALIST_CATEGORIES = [
  { id: "General Medicine", label: "General Medicine", description: "Fever, infections & everyday care", icon: "Stethoscope", count: 28 },
  { id: "Cardiology", label: "Heart Care", description: "Cardiac screening & follow-ups", icon: "HeartPulse", count: 14 },
  { id: "Physiotherapy", label: "Physiotherapy", description: "Pain, mobility & rehabilitation", icon: "Activity", count: 19 },
  { id: "Nutrition", label: "Nutrition", description: "Clinical diet & lifestyle support", icon: "Apple", count: 11 },
  { id: "Mental Wellness", label: "Mental Wellness", description: "Private, supportive counselling", icon: "Brain", count: 16 },
  { id: "Pediatrics", label: "Child Care", description: "Newborn to adolescent care", icon: "Baby", count: 21 },
] as const;

export const CARE_STAFF: CareStaff[] = [
  {
    id: 1,
    slug: "dr-meera-kapoor",
    name: "Dr. Meera Kapoor",
    role: "Senior Consultant",
    specialty: "General Medicine",
    qualification: "MBBS, MD — Internal Medicine",
    experience: 18,
    rating: 4.9,
    reviews: 286,
    languages: ["English", "Hindi", "Marathi"],
    location: "Bandra West, Mumbai",
    nextAvailable: "Today, 4:30 PM",
    slots: ["4:30 PM", "5:00 PM", "6:15 PM"],
    consultationTypes: ["Clinic", "Video", "Home Visit"],
    fee: 900,
    imagePosition: "44% center",
    verified: true,
    popular: true,
    bio: "Known for clear explanations, preventive care planning and thoughtful management of complex adult health concerns.",
  },
  {
    id: 2,
    slug: "dr-arjun-mehta",
    name: "Dr. Arjun Mehta",
    role: "Consultant Cardiologist",
    specialty: "Cardiology",
    qualification: "MBBS, MD, DM — Cardiology",
    experience: 14,
    rating: 4.8,
    reviews: 194,
    languages: ["English", "Hindi", "Gujarati"],
    location: "Andheri East, Mumbai",
    nextAvailable: "Tomorrow, 10:00 AM",
    slots: ["10:00 AM", "11:30 AM", "2:00 PM"],
    consultationTypes: ["Clinic", "Video"],
    fee: 1200,
    imagePosition: "63% center",
    verified: true,
    bio: "Specialises in preventive cardiology, hypertension and evidence-led long-term heart-health management.",
  },
  {
    id: 3,
    slug: "ananya-rao",
    name: "Ananya Rao",
    role: "Senior Physiotherapist",
    specialty: "Physiotherapy",
    qualification: "MPT — Orthopaedics & Sports Rehab",
    experience: 11,
    rating: 4.9,
    reviews: 168,
    languages: ["English", "Hindi", "Kannada"],
    location: "Koramangala, Bengaluru",
    nextAvailable: "Today, 6:00 PM",
    slots: ["6:00 PM", "6:45 PM", "7:30 PM"],
    consultationTypes: ["Clinic", "Video", "Home Visit"],
    fee: 750,
    imagePosition: "76% center",
    verified: true,
    popular: true,
    bio: "Combines hands-on rehabilitation with practical home programs for back pain, sports injuries and post-operative recovery.",
  },
  {
    id: 4,
    slug: "rohan-iyer",
    name: "Rohan Iyer",
    role: "Clinical Nutritionist",
    specialty: "Nutrition",
    qualification: "MSc — Clinical Nutrition & Dietetics",
    experience: 9,
    rating: 4.8,
    reviews: 132,
    languages: ["English", "Hindi", "Tamil"],
    location: "Gurugram Sector 43",
    nextAvailable: "Today, 7:00 PM",
    slots: ["7:00 PM", "7:30 PM", "8:15 PM"],
    consultationTypes: ["Clinic", "Video", "Home Visit"],
    fee: 650,
    imagePosition: "91% center",
    verified: true,
    bio: "Creates sustainable nutrition plans for diabetes, heart health, weight management and digestive concerns.",
  },
  {
    id: 5,
    slug: "dr-nisha-verma",
    name: "Dr. Nisha Verma",
    role: "Consultant Paediatrician",
    specialty: "Pediatrics",
    qualification: "MBBS, MD — Paediatrics",
    experience: 12,
    rating: 4.9,
    reviews: 221,
    languages: ["English", "Hindi", "Punjabi"],
    location: "South Delhi",
    nextAvailable: "Tomorrow, 9:30 AM",
    slots: ["9:30 AM", "10:15 AM", "12:00 PM"],
    consultationTypes: ["Clinic", "Video"],
    fee: 850,
    imagePosition: "43% center",
    verified: true,
    bio: "Offers reassuring, family-centred care for newborns, childhood illnesses, growth and developmental concerns.",
  },
];

export const PATIENT_REVIEWS = [
  {
    id: 1,
    quote: "The booking flow showed me the right specialist, the exact fee and available time before I committed. Dr. Meera was patient and explained every next step clearly.",
    patient: "Priya Shah",
    detail: "Clinic consultation • Mumbai",
    rating: 5,
    initials: "PS",
  },
  {
    id: 2,
    quote: "I booked a video follow-up during my lunch break. It started on time, my previous reports were already available, and the care summary arrived immediately after.",
    patient: "Vikram Nair",
    detail: "Video consultation • Bengaluru",
    rating: 5,
    initials: "VN",
  },
  {
    id: 3,
    quote: "The home physiotherapy option was a huge help after surgery. Availability was transparent and the therapist arrived fully briefed about my recovery plan.",
    patient: "Sunita Malhotra",
    detail: "Home visit • Gurugram",
    rating: 5,
    initials: "SM",
  },
];

export const STAFF_FAQS = [
  {
    id: 1,
    question: "How do I choose the right doctor or care specialist?",
    answer: "Search by symptom, specialty or professional name, then compare experience, languages, consultation modes, ratings and live availability. If you are unsure, the care concierge can help route you to the most appropriate specialty without making a diagnosis.",
  },
  {
    id: 2,
    question: "What is the difference between clinic, video and home consultations?",
    answer: "Clinic visits are best when a physical examination or in-person procedure may be required. Video works well for follow-ups, report reviews and many non-emergency concerns. Home visits are available for selected doctors and allied care specialists based on location and clinical suitability.",
  },
  {
    id: 3,
    question: "Can I reschedule or cancel an appointment?",
    answer: "Yes. Appointments can be rescheduled or cancelled from your DocCursor account. Any fee or refund conditions are shown before confirmation and may vary by professional and consultation type.",
  },
  {
    id: 4,
    question: "Are the ratings and patient reviews verified?",
    answer: "Reviews are accepted only after a completed appointment. Ratings describe the patient experience and should be considered alongside qualifications, experience, consultation fit and your individual care needs.",
  },
];

export const formatStaffFee = (value: number) =>
  value.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
