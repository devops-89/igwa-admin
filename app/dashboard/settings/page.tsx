import type { Metadata } from "next";
import SectionPageCard from "@/components/dashboard/SectionPageCard";

export const metadata: Metadata = {
  title: "Admin Settings | IGWA Admin",
  description: "Workspace and security settings",
};

export default function SettingsPage() {
  return (
    <SectionPageCard
      title="Admin Settings"
      description="Manage authentication policies, workspace preferences, and API limits."
    />
  );
}
