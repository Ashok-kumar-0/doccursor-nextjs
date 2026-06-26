import { faSliders } from "@fortawesome/free-solid-svg-icons";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import type { PreferencesState } from "../types";

const options: Record<keyof PreferencesState, string[]> = {
  defaultDashboard: ["Doctor Dashboard", "Clinical Workspace", "Patient Queue"],
  defaultView: ["Patient Queue First", "Schedule First", "Reports First"],
  clinicalNotesMode: ["Focus Mode", "Structured Mode", "Compact Mode"],
  calendarDensity: ["Comfortable", "Compact", "Spacious"],
  reportView: ["Split View", "Document View", "Comparison View"],
  patientListView: ["List View", "Grid View", "Compact View"],
};

export function PreferencePanel({ preferences, onChange }: { preferences: PreferencesState; onChange: (preferences: PreferencesState) => void }) {
  return <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"><SectionTitle icon={faSliders} title="Workflow preferences" description="Personalize defaults across dashboard, workspace, reports, calendar and patient lists." /><div className="mt-5 grid gap-4 md:grid-cols-2">{(Object.keys(preferences) as Array<keyof PreferencesState>).map((key) => <label key={key} className="text-xs font-semibold text-[#0F172A]">{key.replace(/([A-Z])/g, " $1")}<select className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10" value={preferences[key]} onChange={(event) => onChange({ ...preferences, [key]: event.target.value })}>{options[key].map((option) => <option key={option}>{option}</option>)}</select></label>)}</div></section>;
}