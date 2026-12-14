import type { Metadata } from "next";
import SectionPageCard from "@/components/dashboard/SectionPageCard";

export const metadata: Metadata = {
  title: "Modules | IGWA Admin",
  description: "Admin platform modules",
};

export default function ModulesPage() {
  return (
    <SectionPageCard
      title="Modules"
      description="Configure enabled IGWA platform capabilities and feature flags."
    />
  );
}
