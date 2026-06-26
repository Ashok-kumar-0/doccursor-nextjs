import { faClock } from "@fortawesome/free-solid-svg-icons";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";

export function HeatmapWidget({ data }: { data: number[][] }) {
  const max = Math.max(...data.flat());
  return <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"><SectionTitle icon={faClock} title="Activity heatmap" description="Where demand concentrates across clinic hours." /><div className="mt-4 grid grid-cols-5 gap-1.5">{data.flatMap((row, rowIndex) => row.map((value, colIndex) => <div key={`${rowIndex}-${colIndex}`} className="aspect-square rounded-lg ring-1 ring-[#E2E8F0]" style={{ backgroundColor: `rgba(37, 99, 235, ${0.08 + (value / max) * 0.72})` }} title={`${value} activities`} />))}</div><div className="mt-3 flex justify-between text-[11px] text-[#64748B]"><span>Low</span><span>High clinical activity</span></div></div>;
}