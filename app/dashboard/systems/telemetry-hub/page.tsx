import type { Metadata } from "next";
import SectionPageCard from "@/components/dashboard/SectionPageCard";

export const metadata: Metadata = {
  title: "Telemetry Hub | IGWA Admin",
  description: "Telemetry Hub status",
};

export default function TelemetryHubPage() {
  return (
    <SectionPageCard
      title="Telemetry Hub"
      description="View ingestion pipelines, latency metrics, and service uptime."
    />
  );
}
