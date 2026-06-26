import { faBell, faCalendarCheck, faFilePrescription, faFileWaveform, faPhone, faStethoscope, faVideo } from "@fortawesome/free-solid-svg-icons";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";

export function QuickActionsBar({ onVideo, onVoice, onWorkspace }: { onVideo: () => void; onVoice: () => void; onWorkspace: () => void }) {
  return (
    <div className="flex flex-wrap gap-2 border-b border-[#E2E8F0] bg-white px-4 py-3">
      <ActionButton icon={faFilePrescription}>Share Prescription</ActionButton>
      <ActionButton icon={faFileWaveform}>Share Report</ActionButton>
      <ActionButton icon={faBell}>Schedule Follow-Up</ActionButton>
      <ActionButton icon={faCalendarCheck}>Book Appointment</ActionButton>
      <ActionButton icon={faVideo} onClick={onVideo}>Start Video Call</ActionButton>
      <ActionButton icon={faPhone} onClick={onVoice}>Start Voice Call</ActionButton>
      <ActionButton icon={faStethoscope} variant="primary" onClick={onWorkspace}>Open Clinical Workspace</ActionButton>
    </div>
  );
}