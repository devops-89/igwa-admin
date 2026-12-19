"use client";

import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import { FeedbackStatus } from "@/lib/enum";

export const FEEDBACK_STATUS_DOT_COLORS: Record<FeedbackStatus, string> = {
  [FeedbackStatus.PENDING]: "#f59e0b",
  [FeedbackStatus.APPROVED_FOR_DEVELOPMENT]: "#2563eb",
  [FeedbackStatus.RESOLVED]: "#10b981",
  [FeedbackStatus.REJECTED]: "#ef4444",
};

export function formatFeedbackEnumLabel(value: string): string {
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function renderFeedbackStatusOption(status: FeedbackStatus) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
      <Box
        sx={{
          width: 7,
          height: 7,
          borderRadius: "50%",
          bgcolor: FEEDBACK_STATUS_DOT_COLORS[status] ?? "#6b7280",
          flexShrink: 0,
        }}
      />
      <span>{formatFeedbackEnumLabel(status)}</span>
    </Stack>
  );
}

interface FeedbackStatusSelectProps {
  value: FeedbackStatus;
  loading?: boolean;
  disabled?: boolean;
  ariaLabel: string;
  onChange: (status: FeedbackStatus) => void;
}

export default function FeedbackStatusSelect({
  value,
  loading = false,
  disabled = false,
  ariaLabel,
  onChange,
}: FeedbackStatusSelectProps) {
  return (
    <Stack
      direction="row"
      spacing={1}
      onClick={(event) => event.stopPropagation()}
      onKeyDown={(event) => event.stopPropagation()}
      sx={{ alignItems: "center" }}
    >
      <Select
        size="small"
        value={value}
        disabled={disabled || loading}
        onChange={(event) => onChange(event.target.value as FeedbackStatus)}
        inputProps={{ "aria-label": ariaLabel }}
        sx={{
          minWidth: 185,
          maxWidth: "100%",
          borderRadius: 2,
          fontSize: "0.78rem",
          bgcolor: "#ffffff",
          "& .MuiSelect-select": {
            py: 0.6,
            px: 1.25,
          },
        }}
      >
        {Object.values(FeedbackStatus).map((status) => (
          <MenuItem key={status} value={status}>
            {renderFeedbackStatusOption(status)}
          </MenuItem>
        ))}
      </Select>
      {loading && <CircularProgress size={16} />}
    </Stack>
  );
}
