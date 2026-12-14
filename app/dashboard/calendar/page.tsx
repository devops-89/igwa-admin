import type { Metadata } from "next";
import SectionPageCard from "@/components/dashboard/SectionPageCard";

export const metadata: Metadata = {
  title: "Calendar | IGWA Admin",
  description: "Admin schedule and milestones",
};

export default function CalendarPage() {
  return (
    <SectionPageCard
      title="Calendar"
      description="View scheduled maintenance windows, releases, and team milestones."
    />
  );
}
