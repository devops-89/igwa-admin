"use client";

import Stack from "@mui/material/Stack";
import DashboardGraphs from "./DashboardGraphs";
import DashboardKpiCards from "./DashboardKpiCards";
import { useDashboardSearch } from "./DashboardShell";
import NewlyRegisteredUsers from "./NewlyRegisteredUsers";

export default function DashboardView() {
  const { searchQuery } = useDashboardSearch();

  return (
    <Stack spacing={2.5}>
      <DashboardKpiCards />
      <DashboardGraphs />
      <NewlyRegisteredUsers searchQuery={searchQuery} />
    </Stack>
  );
}
