import { faBriefcaseMedical } from "@fortawesome/free-solid-svg-icons";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { SettingsEmptyState } from "./EmptyStates";
import { professionalInfo } from "../mockData";

export function ProfessionalPanel() {
  const groups = [
    ["Departments", professionalInfo.departments],
    ["Services", professionalInfo.services],
    ["Languages", professionalInfo.languages],
    ["Certifications", professionalInfo.certifications],
    ["Professional Tags", professionalInfo.tags],
  ];
  return <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"><SectionTitle icon={faBriefcaseMedical} title="Professional information" description="Departments, services, languages, certifications and professional tags." /><div className="mt-5 space-y-4">{groups.map(([label, items]) => <div key={label as string}><p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{label as string}</p>{(items as string[]).length ? <div className="mt-2 flex flex-wrap gap-1.5">{(items as string[]).map((item) => <span key={item} className="rounded-md bg-[#F8FAFC] px-2 py-1 text-xs font-medium text-[#64748B] ring-1 ring-[#E2E8F0]">{item}</span>)}</div> : <SettingsEmptyState title="No certifications" description="Add credentials to improve profile trust." />}</div>)}</div></section>;
}