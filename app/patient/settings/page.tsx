"use client";

import PageHeader from "@/components/patient/PageHeader";
import SettingsCard, { SettingsRow, SettingsLinkRow } from "@/components/patient/SettingsCard";
import { Settings } from "lucide-react";

export default function AccountSettings() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Account Settings" description="Manage your account preferences and security" icon={<Settings />} />

      <div className="space-y-6">
        {/* Profile Settings */}
        <SettingsCard title="Profile" description="Personal preferences">
          <SettingsRow
            label="Display Name"
            description="How your name appears across the platform"
            control={<span className="text-sm font-medium text-text-primary">Jane Doe</span>}
          />
          <SettingsRow
            label="Email Address"
            description="Used for notifications and login"
            control={<span className="text-sm text-text-primary">jane.doe@email.com</span>}
          />
          <SettingsRow
            label="Phone Number"
            description="For appointment reminders"
            control={<span className="text-sm text-text-primary">(555) 123-4567</span>}
          />
          <SettingsRow
            label="Date of Birth"
            description="Used for age-based recommendations"
            control={<span className="text-sm text-text-primary">May 14, 1989</span>}
          />
          <SettingsRow
            label="Preferred Language"
            description="Your preferred language for communications"
            control={
              <select className="rounded-lg border border-border-strong bg-card px-3 py-1.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20">
                <option>English</option>
                <option>Spanish</option>
                <option>Mandarin</option>
              </select>
            }
          />
        </SettingsCard>

        {/* Security Settings */}
        <SettingsCard title="Security" description="Protect your account">
          <SettingsLinkRow
            label="Change Password"
            description="Update your account password"
            href="#"
          />
          <SettingsRow
            label="Two-Factor Authentication"
            description="Add an extra layer of security to your account"
            control={
              <button className="rounded-lg bg-surface-subtle px-3 py-1.5 text-xs font-medium text-primary hover:bg-surface-hover transition-colors">
                Enable
              </button>
            }
          />
          <SettingsRow
            label="Active Sessions"
            description="Manage devices where you're logged in"
            control={
              <button className="rounded-lg bg-surface-subtle px-3 py-1.5 text-xs font-medium text-primary hover:bg-surface-hover transition-colors">
                3 active
              </button>
            }
          />
        </SettingsCard>

        {/* Notification Preferences */}
        <SettingsCard title="Notifications" description="Control what updates you receive">
          <SettingsRow
            label="Appointment Reminders"
            description="Get notified about upcoming appointments"
            control={
              <label className="relative inline-flex h-5 w-9 cursor-pointer items-center">
                <input type="checkbox" defaultChecked className="peer sr-only" />
                <span className="absolute inset-0 rounded-full bg-border-strong transition-colors peer-checked:bg-primary" />
                <span className="absolute left-0.5 h-4 w-4 rounded-full bg-card transition-transform peer-checked:translate-x-4 shadow-sm" />
              </label>
            }
          />
          <SettingsRow
            label="Lab & Report Results"
            description="When new results are available"
            control={
              <label className="relative inline-flex h-5 w-9 cursor-pointer items-center">
                <input type="checkbox" defaultChecked className="peer sr-only" />
                <span className="absolute inset-0 rounded-full bg-border-strong transition-colors peer-checked:bg-primary" />
                <span className="absolute left-0.5 h-4 w-4 rounded-full bg-card transition-transform peer-checked:translate-x-4 shadow-sm" />
              </label>
            }
          />
          <SettingsRow
            label="Messages from Doctors"
            description="Direct messages from your care team"
            control={
              <label className="relative inline-flex h-5 w-9 cursor-pointer items-center">
                <input type="checkbox" defaultChecked className="peer sr-only" />
                <span className="absolute inset-0 rounded-full bg-border-strong transition-colors peer-checked:bg-primary" />
                <span className="absolute left-0.5 h-4 w-4 rounded-full bg-card transition-transform peer-checked:translate-x-4 shadow-sm" />
              </label>
            }
          />
          <SettingsRow
            label="Billing & Payments"
            description="Invoices, receipts, and payment confirmations"
            control={
              <label className="relative inline-flex h-5 w-9 cursor-pointer items-center">
                <input type="checkbox" defaultChecked className="peer sr-only" />
                <span className="absolute inset-0 rounded-full bg-border-strong transition-colors peer-checked:bg-primary" />
                <span className="absolute left-0.5 h-4 w-4 rounded-full bg-card transition-transform peer-checked:translate-x-4 shadow-sm" />
              </label>
            }
          />
          <SettingsRow
            label="Medication Reminders"
            description="Daily medication time reminders"
            control={
              <label className="relative inline-flex h-5 w-9 cursor-pointer items-center">
                <input type="checkbox" defaultChecked className="peer sr-only" />
                <span className="absolute inset-0 rounded-full bg-border-strong transition-colors peer-checked:bg-primary" />
                <span className="absolute left-0.5 h-4 w-4 rounded-full bg-card transition-transform peer-checked:translate-x-4 shadow-sm" />
              </label>
            }
          />
          <SettingsRow
            label="Health Tips & Articles"
            description="Occasional wellness content"
            control={
              <label className="relative inline-flex h-5 w-9 cursor-pointer items-center">
                <input type="checkbox" className="peer sr-only" />
                <span className="absolute inset-0 rounded-full bg-border-strong transition-colors peer-checked:bg-primary" />
                <span className="absolute left-0.5 h-4 w-4 rounded-full bg-card transition-transform peer-checked:translate-x-4 shadow-sm" />
              </label>
            }
          />
        </SettingsCard>

        {/* Privacy Preferences */}
        <SettingsCard title="Privacy" description="Control your data and communication preferences">
          <SettingsRow
            label="Share Data with Specialists"
            description="Allow your data to be shared with referred providers"
            control={
              <label className="relative inline-flex h-5 w-9 cursor-pointer items-center">
                <input type="checkbox" defaultChecked className="peer sr-only" />
                <span className="absolute inset-0 rounded-full bg-border-strong transition-colors peer-checked:bg-primary" />
                <span className="absolute left-0.5 h-4 w-4 rounded-full bg-card transition-transform peer-checked:translate-x-4 shadow-sm" />
              </label>
            }
          />
          <SettingsRow
            label="Research Participation"
            description="Anonymized data used for medical research"
            control={
              <label className="relative inline-flex h-5 w-9 cursor-pointer items-center">
                <input type="checkbox" className="peer sr-only" />
                <span className="absolute inset-0 rounded-full bg-border-strong transition-colors peer-checked:bg-primary" />
                <span className="absolute left-0.5 h-4 w-4 rounded-full bg-card transition-transform peer-checked:translate-x-4 shadow-sm" />
              </label>
            }
          />
          <SettingsRow
            label="Marketing Communications"
            description="Promotional offers and health program updates"
            control={
              <label className="relative inline-flex h-5 w-9 cursor-pointer items-center">
                <input type="checkbox" className="peer sr-only" />
                <span className="absolute inset-0 rounded-full bg-border-strong transition-colors peer-checked:bg-primary" />
                <span className="absolute left-0.5 h-4 w-4 rounded-full bg-card transition-transform peer-checked:translate-x-4 shadow-sm" />
              </label>
            }
          />
          <SettingsLinkRow
            label="Download My Data"
            description="Export your health information"
            href="#"
          />
          <SettingsLinkRow
            label="Delete Account"
            description="Permanently remove your account and data"
            href="#"
          />
        </SettingsCard>
      </div>
    </div>
  );
}
