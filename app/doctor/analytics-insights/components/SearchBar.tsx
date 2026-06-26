import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

export function SearchBar({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <div className="flex min-h-10 flex-1 items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 transition focus-within:border-[#2563EB] focus-within:ring-4 focus-within:ring-[#2563EB]/10"><FontAwesomeIcon icon={faMagnifyingGlass} className="h-4 w-4 text-[#2563EB]" /><input value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search patient, condition, doctor, metric or report" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400" /></div>;
}