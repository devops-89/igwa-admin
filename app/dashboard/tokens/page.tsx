import type { Metadata } from "next";
import SectionPageCard from "@/components/dashboard/SectionPageCard";

export const metadata: Metadata = {
  title: "Tokens | IGWA Admin",
  description: "Token consumption and quota management",
};

export default function TokensPage() {
  return (
    <SectionPageCard
      title="Tokens Usage"
      description="Inspect daily input and output token consumption and monthly quota limits."
      metricLabel="of 7.0M monthly quota"
      metricValue="4.82M"
    />
  );
}
