import type { Metadata } from "next";
import SectionPageCard from "@/components/dashboard/SectionPageCard";

export const metadata: Metadata = {
  title: "Billing Service | IGWA Admin",
  description: "Billing Service status",
};

export default function BillingServicePage() {
  return (
    <SectionPageCard
      title="Billing Service"
      description="Monitor plan subscriptions, invoices, and webhook deliveries."
    />
  );
}
