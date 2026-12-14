"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";

interface SectionPageCardProps {
  title: string;
  description: string;
  metricLabel?: string;
  metricValue?: string;
}

export default function SectionPageCard({
  title,
  description,
  metricLabel,
  metricValue,
}: SectionPageCardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 3, sm: 4 },
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {description}
          </Typography>
          {metricLabel && metricValue && (
            <Stack direction="row" spacing={1} sx={{ mt: 2, alignItems: "baseline" }}>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                {metricValue}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {metricLabel}
              </Typography>
            </Stack>
          )}
        </Box>

        <Button
          component={Link}
          href="/dashboard"
          variant="outlined"
          startIcon={<ArrowBackOutlinedIcon fontSize="small" />}
          sx={{
            color: "text.primary",
            borderColor: "divider",
            borderRadius: 2,
            "&:hover": { borderColor: "#d1d5db", bgcolor: "#f9fafb" },
          }}
        >
          Back to Dashboard
        </Button>
      </Stack>
    </Paper>
  );
}
