"use client";

import * as React from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";
import ChatBubbleOutlineOutlinedIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import { DASHBOARD_KPIS } from "@/lib/dashboardData";

const KPI_ICONS: Record<string, React.ReactNode> = {
  "user-count": <PeopleOutlinedIcon sx={{ fontSize: 17 }} />,
  "feedbacks-count": <ChatBubbleOutlineOutlinedIcon sx={{ fontSize: 17 }} />,
  "tokens-used": <BoltOutlinedIcon sx={{ fontSize: 17 }} />,
};

export default function DashboardKpiCards() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: "repeat(3, minmax(0, 1fr))",
        },
        gap: 2.5,
      }}
    >
      {DASHBOARD_KPIS.map((kpi) => (
        <Paper
          key={kpi.id}
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1.5,
              mb: 2,
            }}
          >
            <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
              <Box
                sx={{
                  width: 30,
                  height: 30,
                  borderRadius: 1.5,
                  border: "1px solid",
                  borderColor: "divider",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "text.secondary",
                  bgcolor: "#fafafa",
                }}
              >
                {KPI_ICONS[kpi.id]}
              </Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                {kpi.title}
              </Typography>
            </Stack>

            <Button
              component={Link}
              href={kpi.targetHref}
              variant="outlined"
              size="small"
              sx={{
                color: "text.primary",
                borderColor: "divider",
                borderRadius: 2,
                px: 1.5,
                py: 0.45,
                fontSize: "0.78rem",
                fontWeight: 500,
                "&:hover": {
                  borderColor: "#d1d5db",
                  bgcolor: "#f9fafb",
                },
              }}
            >
              View details
            </Button>
          </Stack>

          <Box sx={{ mb: 2 }}>
            <Typography variant="h4" sx={{ fontWeight: 700, lineHeight: 1.15 }}>
              {kpi.value}
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              sx={{ alignItems: "center", mt: 1 }}
            >
              <Box
                component="span"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.25,
                  px: 0.75,
                  py: 0.2,
                  borderRadius: 1.25,
                  bgcolor: "#ecfdf5",
                  color: "#059669",
                  fontSize: "0.72rem",
                  fontWeight: 600,
                }}
              >
                <ArrowUpwardIcon sx={{ fontSize: 12 }} />
                {kpi.delta}
              </Box>
              <Typography variant="caption" color="text.secondary">
                {kpi.subtitle}
              </Typography>
            </Stack>
          </Box>

          <Stack
            direction="row"
            sx={{
              pt: 1.5,
              borderTop: "1px dashed",
              borderColor: "divider",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography variant="caption" color="text.secondary">
              {kpi.detailLabel}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {kpi.detailValue}
            </Typography>
          </Stack>
        </Paper>
      ))}
    </Box>
  );
}
