import type { Metadata } from "next";
import SectionPageCard from "@/components/dashboard/SectionPageCard";

export const metadata: Metadata = {
  title: "Audit Logs | IGWA Admin",
  description: "System audit trail",
};

export default function AuditLogsPage() {
  return (
    <SectionPageCard
      title="Audit Logs"
      description="Inspect administrative actions, permission changes, and security events."
    />
  );
}
