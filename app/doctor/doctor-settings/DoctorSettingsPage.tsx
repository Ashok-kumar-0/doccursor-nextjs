"use client";

import { AnimatePresence, motion } from "framer-motion";
import { faGear, faPlug } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { SectionTitle } from "../doctor-workspace/components/SectionTitle";
import { AccountPanel } from "./components/AccountPanel";
import { AvailabilityScheduler } from "./components/AvailabilityScheduler";
import { IntegrationCard } from "./components/IntegrationCard";
import { NotificationPanel } from "./components/NotificationPanel";
import { PreferencePanel } from "./components/PreferencePanel";
import { ProfessionalPanel } from "./components/ProfessionalPanel";
import { ProfileEditor } from "./components/ProfileEditor";
import { ProfileSummary } from "./components/ProfileSummary";
import { SecurityPanel } from "./components/SecurityPanel";
import { SettingsSidebar } from "./components/SettingsSidebar";
import { SettingsSkeleton } from "./components/SkeletonStates";
import { ThemeSelector } from "./components/ThemeSelector";
import { initialAvailability, initialNotifications, initialPreferences, initialProfile, initialSecurity, integrations as integrationSeed } from "./mockData";
import type { SettingsCategory } from "./types";

export default function DoctorSettingsPage({ initialCategory = "Profile" }: { initialCategory?: SettingsCategory }) {
  const [isLoading, setIsLoading] = useState(true);
  const [category, setCategory] = useState<SettingsCategory>(initialCategory);
  const [profile, setProfile] = useState(initialProfile);
  const [availability, setAvailability] = useState(initialAvailability);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [preferences, setPreferences] = useState(initialPreferences);
  const [security, setSecurity] = useState(initialSecurity);
  const [integrations, setIntegrations] = useState(integrationSeed);
  const [theme, setTheme] = useState("Light Mode");
  const [density, setDensity] = useState("Comfortable");

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), 650);
    return () => window.clearTimeout(timeout);
  }, []);

  const content = () => {
    if (category === "Profile") return <ProfileEditor profile={profile} onChange={setProfile} />;
    if (category === "Professional Information") return <ProfessionalPanel />;
    if (category === "Availability") return <AvailabilityScheduler availability={availability} onChange={setAvailability} />;
    if (category === "Notifications") return <NotificationPanel settings={notifications} onChange={setNotifications} />;
    if (category === "Preferences") return <PreferencePanel preferences={preferences} onChange={setPreferences} />;
    if (category === "Security") return <SecurityPanel security={security} onChange={setSecurity} />;
    if (category === "Appearance") return <ThemeSelector theme={theme} onChange={setTheme} density={density} onDensityChange={setDensity} />;
    if (category === "Account") return <AccountPanel />;
    return (
      <section className="rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
        <SectionTitle icon={faPlug} title="Integrations" description="Connect calendar, video, email, SMS, EHR and enterprise tools." />
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          {integrations.map((integration) => (
            <IntegrationCard key={integration.id} integration={integration} onToggle={() => setIntegrations((current) => current.map((item) => item.id === integration.id ? { ...item, connected: !item.connected } : item))} />
          ))}
        </div>
      </section>
    );
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]" data-route="/doctor/settings">
      <main className="mx-auto max-w-[1800px] px-3 py-4 sm:px-4 md:px-6">
        <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="mb-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
          <SectionTitle icon={faGear} title="Doctor Profile, Availability & Settings Center" description="Personal command center for identity, schedules, security, workflow preferences and account controls." />
        </motion.section>
        <div className="grid gap-4 xl:grid-cols-[320px_minmax(0,1fr)_340px] 2xl:grid-cols-[350px_minmax(0,1fr)_380px]">
          <aside className="xl:sticky xl:top-4 xl:max-h-[calc(100vh-96px)] xl:self-start xl:overflow-y-auto xl:pr-1"><SettingsSidebar selected={category} onSelect={setCategory} /></aside>
          <section className="min-w-0">
            {isLoading ? <SettingsSkeleton /> : <AnimatePresence mode="wait"><motion.div key={category} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.24 }}>{content()}</motion.div></AnimatePresence>}
          </section>
          <aside className="xl:sticky xl:top-4 xl:max-h-[calc(100vh-96px)] xl:self-start xl:overflow-y-auto xl:pr-1"><ProfileSummary profile={profile} /></aside>
        </div>
      </main>
    </div>
  );
}