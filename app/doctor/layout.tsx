import { DoctorAppShell } from "./doctor-shell/components/DoctorAppShell";

import "./doctor-css.css";

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  return <DoctorAppShell>{children}</DoctorAppShell>;
}
