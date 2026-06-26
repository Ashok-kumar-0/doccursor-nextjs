import { faBell, faComments, faFileWaveform, faPills, faStethoscope, faVideo } from "@fortawesome/free-solid-svg-icons";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";

export function QuickActionPanel({ onOpenWorkspace }: { onOpenWorkspace: () => void }) {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SectionTitle icon={faStethoscope} title="Quick launch actions" description="Move from patient intelligence into clinical work." />
      <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
        <ActionButton icon={faStethoscope} variant="primary" onClick={onOpenWorkspace}>Open Clinical Workspace</ActionButton>
        <ActionButton icon={faFileWaveform}>View Reports</ActionButton>
        <ActionButton icon={faPills}>View Prescriptions</ActionButton>
        <ActionButton icon={faBell}>Schedule Follow-Up</ActionButton>
        <ActionButton icon={faComments}>Message Patient</ActionButton>
        <ActionButton icon={faVideo}>Start Video Consultation</ActionButton>
      </div>
    </section>
  );
}