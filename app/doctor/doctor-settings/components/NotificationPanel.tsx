import { faBell } from "@fortawesome/free-solid-svg-icons";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { ToggleSwitch } from "./ToggleSwitch";
import type { NotificationSettings } from "../types";

export function NotificationPanel({ settings, onChange }: { settings: NotificationSettings; onChange: (settings: NotificationSettings) => void }) {
  return <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"><SectionTitle icon={faBell} title="Notification settings" description="Control clinical alerts and delivery channels." /><div className="mt-5 grid gap-3 md:grid-cols-2">{Object.entries(settings).map(([label, checked]) => <div key={label} className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"><div><p className="text-sm font-semibold text-[#0F172A]">{label}</p><p className="mt-1 text-xs text-[#64748B]">Receive {label.toLowerCase()} notifications.</p></div><ToggleSwitch checked={checked} onChange={(value) => onChange({ ...settings, [label]: value })} /></div>)}</div></section>;
}