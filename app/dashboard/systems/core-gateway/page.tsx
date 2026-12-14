import type { Metadata } from "next";
import SectionPageCard from "@/components/dashboard/SectionPageCard";

export const metadata: Metadata = {
  title: "Core Auth Gateway | IGWA Admin",
  description: "Core Auth Gateway status",
};

export default function CoreGatewayPage() {
  return (
    <SectionPageCard
      title="Core Auth Gateway"
      description="Manage SSO providers, token lifetimes, and gateway health."
    />
  );
}
