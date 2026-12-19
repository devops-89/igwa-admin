import * as React from "react";
import type { Metadata } from "next";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import FeedbackDetailsView from "@/components/feedbacks/FeedbackDetailsView";

export const metadata: Metadata = {
  title: "Feedback Details | IGWA Admin",
  description: "View IGWA Admin feedback details",
};

async function FeedbackDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <FeedbackDetailsView feedbackId={id} />;
}

export default function FeedbackDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <React.Suspense
      fallback={
        <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
          <CircularProgress size={32} />
        </Box>
      }
    >
      <FeedbackDetailsContent params={params} />
    </React.Suspense>
  );
}
