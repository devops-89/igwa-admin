import type { Metadata } from "next";
import FeedbacksView from "@/components/feedbacks/FeedbacksView";

export const metadata: Metadata = {
  title: "Feedbacks | IGWA Admin",
  description: "User feedback submissions",
};

export default function FeedbacksPage() {
  return <FeedbacksView />;
}
