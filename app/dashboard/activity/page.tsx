import type { Metadata } from "next";
import SectionPageCard from "@/components/dashboard/SectionPageCard";

export const metadata: Metadata = {
  title: "Activity | IGWA Admin",
  description: "User and platform activity",
};

export default function ActivityPage() {
  return (
    <SectionPageCard
      title="Activity"
      description="Monitor recent sign-ins, session trends, and real-time platform events."
      metricLabel="active sessions this week"
      metricValue="9,840"
    />
  );
}
