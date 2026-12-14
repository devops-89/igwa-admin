import type { Metadata } from "next";
import SectionPageCard from "@/components/dashboard/SectionPageCard";

export const metadata: Metadata = {
  title: "Feedbacks | IGWA Admin",
  description: "User feedback submissions",
};

export default function FeedbacksPage() {
  return (
    <SectionPageCard
      title="Feedbacks"
      description="Review user feedback submissions, resolution statuses, and ratings."
      metricLabel="total feedbacks (94% resolved)"
      metricValue="1,942"
    />
  );
}
