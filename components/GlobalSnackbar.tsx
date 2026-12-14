"use client";

import * as React from "react";
import Alert from "@mui/material/Alert";
import Snackbar, { type SnackbarCloseReason } from "@mui/material/Snackbar";
import { useSnackbarStore } from "@/store/snackbarStore";

export default function GlobalSnackbar() {
  const open = useSnackbarStore((state) => state.open);
  const message = useSnackbarStore((state) => state.message);
  const severity = useSnackbarStore((state) => state.severity);
  const hideSnackbar = useSnackbarStore((state) => state.hideSnackbar);

  const handleClose = (
    _event: React.SyntheticEvent | Event | null,
    reason: SnackbarCloseReason,
  ) => {
    if (reason === "clickaway") {
      return;
    }
    hideSnackbar();
  };

  return (
    <Snackbar
      open={open}
      autoHideDuration={4000}
      onClose={handleClose}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
    >
      <Alert
        onClose={hideSnackbar}
        severity={severity}
        variant="filled"
        sx={{ width: "100%", borderRadius: 2 }}
      >
        {message}
      </Alert>
    </Snackbar>
  );
}
