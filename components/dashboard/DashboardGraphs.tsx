"use client";

import * as React from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import ShowChartOutlinedIcon from "@mui/icons-material/ShowChartOutlined";
import { TOKEN_USAGE_SERIES, USER_ANALYTICS_SERIES } from "@/lib/dashboardData";

function GraphHeader({
  icon,
  title,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  href: string;
}) {
  return (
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
          {icon}
        </Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
      </Stack>

      <Button
        component={Link}
        href={href}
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
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
      <Box
        sx={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          bgcolor: color,
        }}
      />
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
    </Stack>
  );
}

function UserAnalyticsGraph() {
  const width = 460;
  const height = 180;
  const padX = 20;
  const padY = 16;
  const maxVal = 14000;

  const toCoords = (values: number[]) =>
    values.map((val, idx) => {
      const x =
        padX + (idx / (values.length - 1)) * (width - padX * 2);
      const y =
        height - padY - (val / maxVal) * (height - padY * 2);
      return { x, y, val };
    });

  const activeCoords = toCoords(
    USER_ANALYTICS_SERIES.map((d) => d.activeUsers),
  );
  const signupCoords = toCoords(
    USER_ANALYTICS_SERIES.map((d) => d.newSignups),
  );

  const buildPolyline = (pts: { x: number; y: number }[]) =>
    pts.map((p) => `${p.x},${p.y}`).join(" ");

  const areaPath = [
    `M ${activeCoords[0].x},${height - padY}`,
    ...activeCoords.map((p) => `L ${p.x},${p.y}`),
    `L ${activeCoords[activeCoords.length - 1].x},${height - padY}`,
    "Z",
  ].join(" ");

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <GraphHeader
        icon={<ShowChartOutlinedIcon sx={{ fontSize: 17 }} />}
        title="User Analytics"
        href="/dashboard/users"
      />

      <Stack
        direction="row"
        spacing={2.5}
        sx={{ alignItems: "center", justifyContent: "space-between", mb: 1.5 }}
      >
        <Typography variant="body2" color="text.secondary">
          Monthly active users vs new registrations
        </Typography>
        <Stack direction="row" spacing={2}>
          <LegendDot color="#2563eb" label="Active Users" />
          <LegendDot color="#10b981" label="New Signups" />
        </Stack>
      </Stack>

      <Box sx={{ width: "100%" }}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          style={{ width: "100%", height: "auto", display: "block" }}
        >
          <defs>
            <linearGradient id="userAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75, 1].map((step) => {
            const y = height - padY - step * (height - padY * 2);
            return (
              <line
                key={step}
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="#e5e7eb"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
            );
          })}

          <path d={areaPath} fill="url(#userAreaGrad)" />

          <polyline
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={buildPolyline(activeCoords)}
          />
          <polyline
            fill="none"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={buildPolyline(signupCoords)}
          />

          {activeCoords.map((pt, i) => (
            <circle
              key={`a-${i}`}
              cx={pt.x}
              cy={pt.y}
              r="3.5"
              fill="#ffffff"
              stroke="#2563eb"
              strokeWidth="2"
            />
          ))}
          {signupCoords.map((pt, i) => (
            <circle
              key={`s-${i}`}
              cx={pt.x}
              cy={pt.y}
              r="3.5"
              fill="#ffffff"
              stroke="#10b981"
              strokeWidth="2"
            />
          ))}
        </svg>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: `repeat(${USER_ANALYTICS_SERIES.length}, 1fr)`,
            pt: 0.75,
          }}
        >
          {USER_ANALYTICS_SERIES.map((item) => (
            <Typography
              key={item.label}
              variant="caption"
              color="text.secondary"
              sx={{ textAlign: "center" }}
            >
              {item.label}
            </Typography>
          ))}
        </Box>
      </Box>
    </Paper>
  );
}

function TokensUsageGraph() {
  const maxDailyTotal = 1050;

  return (
    <Paper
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
      <GraphHeader
        icon={<BarChartOutlinedIcon sx={{ fontSize: 17 }} />}
        title="Tokens Graph"
        href="/dashboard/tokens"
      />

      <Stack
        direction="row"
        spacing={2.5}
        sx={{ alignItems: "center", justifyContent: "space-between", mb: 2 }}
      >
        <Typography variant="body2" color="text.secondary">
          Daily stacked token consumption (K)
        </Typography>
        <Stack direction="row" spacing={2}>
          <LegendDot color="#2563eb" label="Input" />
          <LegendDot color="#06b6d4" label="Output" />
        </Stack>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: `repeat(${TOKEN_USAGE_SERIES.length}, 1fr)`,
          gap: 1.5,
          alignItems: "end",
          height: 165,
          borderBottom: "1px dashed",
          borderColor: "divider",
          pb: 1,
        }}
      >
        {TOKEN_USAGE_SERIES.map((point) => {
          const inputPct = (point.inputTokensK / maxDailyTotal) * 100;
          const outputPct = (point.outputTokensK / maxDailyTotal) * 100;
          const totalK = point.inputTokensK + point.outputTokensK;

          return (
            <Tooltip
              key={point.label}
              title={`${point.label}: ${totalK}K tokens (${point.inputTokensK}K in / ${point.outputTokensK}K out)`}
            >
              <Stack
                spacing={0.5}
                sx={{
                  height: "100%",
                  justifyContent: "flex-end",
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    width: 22,
                    height: `${outputPct}%`,
                    bgcolor: "#06b6d4",
                    borderRadius: "5px 5px 2px 2px",
                  }}
                />
                <Box
                  sx={{
                    width: 22,
                    height: `${inputPct}%`,
                    bgcolor: "#2563eb",
                    borderRadius: "2px 2px 4px 4px",
                  }}
                />
              </Stack>
            </Tooltip>
          );
        })}
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: `repeat(${TOKEN_USAGE_SERIES.length}, 1fr)`,
          gap: 1.5,
          pt: 1,
        }}
      >
        {TOKEN_USAGE_SERIES.map((point) => (
          <Typography
            key={point.label}
            variant="caption"
            color="text.secondary"
            sx={{ textAlign: "center" }}
          >
            {point.label}
          </Typography>
        ))}
      </Box>
    </Paper>
  );
}

export default function DashboardGraphs() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          lg: "repeat(2, minmax(0, 1fr))",
        },
        gap: 2.5,
      }}
    >
      <UserAnalyticsGraph />
      <TokensUsageGraph />
    </Box>
  );
}
