import * as React from "react";
import type { Metadata } from "next";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import UserDetailsView from "@/components/users/UserDetailsView";

export const metadata: Metadata = {
  title: "User Details | IGWA Admin",
  description: "View IGWA Admin user profile details",
};

async function UserDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <UserDetailsView userId={id} />;
}

export default function UserDetailsPage({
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
      <UserDetailsContent params={params} />
    </React.Suspense>
  );
}
