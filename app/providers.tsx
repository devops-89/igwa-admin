"use client";

import * as React from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import GlobalSnackbar from "@/components/GlobalSnackbar";
import Modal from "@/components/widgets/Modal";
import theme from "./theme";

export default function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppRouterCacheProvider options={{ key: "mui" }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
        <Modal />
        <GlobalSnackbar />
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
