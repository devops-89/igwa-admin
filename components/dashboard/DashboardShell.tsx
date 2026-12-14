"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import DashboardSidebar from "./DashboardSidebar";
import DashboardTopbar from "./DashboardTopbar";

interface DashboardSearchContextValue {
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
}

const DashboardSearchContext = React.createContext<DashboardSearchContextValue>({
  searchQuery: "",
  setSearchQuery: () => {},
});

export function useDashboardSearch() {
  return React.useContext(DashboardSearchContext);
}

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  const [searchQuery, setSearchQuery] = React.useState("");
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [desktopOpen, setDesktopOpen] = React.useState(true);

  const handleToggleSidebar = () => {
    if (isDesktop) {
      setDesktopOpen((prev) => !prev);
    } else {
      setMobileOpen((prev) => !prev);
    }
  };

  return (
    <DashboardSearchContext.Provider value={{ searchQuery, setSearchQuery }}>
      <Box
        sx={{
          display: "flex",
          minHeight: "100vh",
          bgcolor: "background.default",
        }}
      >
        <DashboardSidebar
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
          desktopOpen={desktopOpen}
        />

        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <DashboardTopbar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onToggleSidebar={handleToggleSidebar}
          />

          <Box
            component="main"
            sx={{
              flex: 1,
              p: { xs: 2, sm: 3 },
              maxWidth: 1440,
              width: "100%",
              mx: "auto",
            }}
          >
            {children}
          </Box>
        </Box>
      </Box>
    </DashboardSearchContext.Provider>
  );
}
