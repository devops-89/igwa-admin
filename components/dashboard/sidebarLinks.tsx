import * as React from "react";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import ChatBubbleOutlineOutlinedIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import ShowChartOutlinedIcon from "@mui/icons-material/ShowChartOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";

export interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

export interface SystemBadgeItem {
  href: string;
  label: string;
  color: string;
  icon: React.ReactNode;
}

export const MAIN_ITEMS: NavItem[] = [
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

export const OPERATIONS_ITEMS: NavItem[] = [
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

export const SYSTEM_ITEMS: SystemBadgeItem[] = [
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
