"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import ChatBubbleOutlineOutlinedIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import ShowChartOutlinedIcon from "@mui/icons-material/ShowChartOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";

export const DRAWER_WIDTH = 244;

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

interface SystemBadgeItem {
  href: string;
  label: string;
  color: string;
  icon: React.ReactNode;
}

const MAIN_ITEMS: NavItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: <HomeOutlinedIcon fontSize="small" />,
  },
  {
    href: "/dashboard/users",
    label: "Users",
    icon: <PeopleOutlinedIcon fontSize="small" />,
  },
  {
    href: "/dashboard/activity",
    label: "Activity",
    icon: <ShowChartOutlinedIcon fontSize="small" />,
  },
  {
    href: "/dashboard/calendar",
    label: "Calendar",
    icon: <CalendarTodayOutlinedIcon fontSize="small" />,
  },
];

const OPERATIONS_ITEMS: NavItem[] = [
  {
    href: "/dashboard/feedbacks",
    label: "Feedbacks",
    icon: <ChatBubbleOutlineOutlinedIcon fontSize="small" />,
  },
  {
    href: "/dashboard/tokens",
    label: "Tokens",
    icon: <BoltOutlinedIcon fontSize="small" />,
  },
  {
    href: "/dashboard/modules",
    label: "Modules",
    icon: <GridViewOutlinedIcon fontSize="small" />,
  },
  {
    href: "/dashboard/audit-logs",
    label: "Audit Logs",
    icon: <AssessmentOutlinedIcon fontSize="small" />,
  },
  {
    href: "/dashboard/settings",
    label: "Admin Settings",
    icon: <SettingsOutlinedIcon fontSize="small" />,
  },
];

const SYSTEM_ITEMS: SystemBadgeItem[] = [
  {
    href: "/dashboard/systems/core-gateway",
    label: "Core Auth Gateway",
    color: "#6366f1",
    icon: <VerifiedUserOutlinedIcon sx={{ fontSize: 14, color: "#fff" }} />,
  },
  {
    href: "/dashboard/systems/billing-service",
    label: "Billing Service",
    color: "#ea580c",
    icon: <ReceiptLongOutlinedIcon sx={{ fontSize: 14, color: "#fff" }} />,
  },
  {
    href: "/dashboard/systems/telemetry-hub",
    label: "Telemetry Hub",
    color: "#111827",
    icon: <HubOutlinedIcon sx={{ fontSize: 14, color: "#fff" }} />,
  },
];

interface DashboardSidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
  desktopOpen: boolean;
}

function SidebarContent({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  const renderSection = (title: string, items: NavItem[]) => (
    <Box sx={{ mb: 2 }}>
      <Typography
        variant="caption"
        sx={{
          px: 1.5,
          pb: 0.75,
          display: "block",
          fontWeight: 600,
          letterSpacing: "0.06em",
          color: "text.secondary",
          fontSize: "0.7rem",
        }}
      >
        {title}
      </Typography>
      <List
        disablePadding
        sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}
      >
        {items.map((item) => {
          const selected = pathname === item.href;
          return (
            <ListItemButton
              key={item.href}
              component={Link}
              href={item.href}
              selected={selected}
              onClick={onNavigate}
              sx={{
                borderRadius: 2,
                px: 1.5,
                py: 0.85,
                color: selected ? "text.primary" : "text.secondary",
                bgcolor: selected ? "#f3f4f6" : "transparent",
                "&.Mui-selected": {
                  bgcolor: "#f1f5f9",
                  color: "text.primary",
                  "&:hover": { bgcolor: "#e2e8f0" },
                },
                "&:hover": { bgcolor: "#f8fafc" },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 32,
                  color: selected ? "text.primary" : "text.secondary",
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: "0.875rem",
                      fontWeight: selected ? 600 : 500,
                    },
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#fcfcfd",
        px: 1.5,
        py: 2,
      }}
    >
      <Paper
        elevation={0}
        component={Link}
        href="/dashboard"
        sx={{
          px: 1.5,
          py: 1,
          mb: 2.5,
          borderRadius: 2.5,
          border: "1px solid",
          borderColor: "divider",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "inherit",
          textDecoration: "none",
        }}
      >
        <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
          <Box
            sx={{
              width: 28,
              height: 28,
              borderRadius: 1.5,
              background: "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
            }}
          >
            <AdminPanelSettingsOutlinedIcon sx={{ fontSize: 18 }} />
          </Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            IGWA Admin
          </Typography>
        </Stack>
        <KeyboardArrowDownIcon fontSize="small" color="action" />
      </Paper>

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {renderSection("MAIN", MAIN_ITEMS)}
        {renderSection("OPERATIONS", OPERATIONS_ITEMS)}

        <Box>
          <Typography
            variant="caption"
            sx={{
              px: 1.5,
              pb: 0.75,
              display: "block",
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: "text.secondary",
              fontSize: "0.7rem",
            }}
          >
            SYSTEMS
          </Typography>
          <List
            disablePadding
            sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}
          >
            {SYSTEM_ITEMS.map((item) => {
              const selected = pathname === item.href;
              return (
                <ListItemButton
                  key={item.href}
                  component={Link}
                  href={item.href}
                  selected={selected}
                  onClick={onNavigate}
                  sx={{
                    borderRadius: 2,
                    px: 1.5,
                    py: 0.85,
                    color: selected ? "text.primary" : "text.secondary",
                    "&.Mui-selected": {
                      bgcolor: "#f1f5f9",
                      color: "text.primary",
                      "&:hover": { bgcolor: "#e2e8f0" },
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <Box
                      sx={{
                        width: 20,
                        height: 20,
                        borderRadius: 1,
                        bgcolor: item.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {item.icon}
                    </Box>
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    slotProps={{
                      primary: {
                        noWrap: true,
                        sx: {
                          fontSize: "0.85rem",
                          fontWeight: selected ? 600 : 500,
                        },
                      },
                    }}
                  />
                </ListItemButton>
              );
            })}
          </List>
        </Box>
      </Box>
    </Box>
  );
}

export default function DashboardSidebar({
  mobileOpen,
  onCloseMobile,
  desktopOpen,
}: DashboardSidebarProps) {
  return (
    <>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onCloseMobile}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            boxSizing: "border-box",
            borderRight: "1px solid",
            borderColor: "divider",
          },
        }}
      >
        <SidebarContent onNavigate={onCloseMobile} />
      </Drawer>

      {desktopOpen && (
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: "none", md: "block" },
            width: DRAWER_WIDTH,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: DRAWER_WIDTH,
              boxSizing: "border-box",
              borderRight: "1px solid",
              borderColor: "divider",
            },
          }}
        >
          <SidebarContent />
        </Drawer>
      )}
    </>
  );
}
