"use client";

import * as React from "react";
import Link from "next/link";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import { useUserDetails } from "@/hooks/users/getUserDetails";
import { USER_STATUS } from "@/lib/enum";
import type { UserDetails } from "@/lib/types";

interface UserDetailsViewProps {
  userId: string;
}

const STATUS_DOT_COLORS: Record<USER_STATUS, string> = {
  [USER_STATUS.ACTIVE]: "#10b981",
  [USER_STATUS.PENDING]: "#f59e0b",
  [USER_STATUS.INACTIVE]: "#6b7280",
  [USER_STATUS.BLOCKED]: "#ef4444",
};

function formatEnumLabel(value: string): string {
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function getDisplayName(user: UserDetails): string {
  const fullName =
    user.name?.trim() ||
    `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();
  if (fullName) return fullName;
  if (user.username) return user.username;
  if (user.email) return user.email;
  return "User Profile";
}

function getInitials(user: UserDetails): string {
  const first = user.firstName?.trim().charAt(0) ?? "";
  const last = user.lastName?.trim().charAt(0) ?? "";
  if (first || last) return `${first}${last}`.toUpperCase();
  return getDisplayName(user).slice(0, 2).toUpperCase();
}

function formatDateTime(value: string | null): string {
  if (!value) return "—";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "—";
  return parsed.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function DetailField({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-start" }}>
      <Box
        sx={{
          width: 34,
          height: 34,
          borderRadius: 2,
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "#f8fafc",
          color: "text.secondary",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          mt: 0.25,
        }}
      >
        {icon}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block" }}
        >
          {label}
        </Typography>
        <Typography
          variant="body2"
          sx={{ fontWeight: 600, wordBreak: "break-word" }}
        >
          {value}
        </Typography>
      </Box>
    </Stack>
  );
}

export default function UserDetailsView({ userId }: UserDetailsViewProps) {
  const { user, loading, error, fetchUserDetails } = useUserDetails();

  const loadDetails = React.useCallback(() => {
    void fetchUserDetails(userId);
  }, [fetchUserDetails, userId]);

  React.useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  return (
    <Stack spacing={2.5}>
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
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
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Button
              component={Link}
              href="/dashboard/users"
              variant="outlined"
              size="small"
              startIcon={<ArrowBackOutlinedIcon fontSize="small" />}
              sx={{
                color: "text.primary",
                borderColor: "divider",
                borderRadius: 2,
                "&:hover": { borderColor: "#d1d5db", bgcolor: "#f9fafb" },
              }}
            >
              Back to Users
            </Button>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              User Details
            </Typography>
          </Stack>

          <Button
            variant="outlined"
            size="small"
            startIcon={<RefreshOutlinedIcon fontSize="small" />}
            onClick={loadDetails}
            disabled={loading}
            sx={{
              color: "text.primary",
              borderColor: "divider",
              borderRadius: 2,
              "&:hover": { borderColor: "#d1d5db", bgcolor: "#f9fafb" },
            }}
          >
            Refresh
          </Button>
        </Stack>
      </Paper>

      {loading ? (
        <Paper
          elevation={0}
          sx={{
            p: 6,
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <CircularProgress size={32} />
          <Typography variant="body2" color="text.secondary">
            Loading user details...
          </Typography>
        </Paper>
      ) : error || !user ? (
        <Paper
          elevation={0}
          sx={{
            p: 5,
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            textAlign: "center",
          }}
        >
          <Typography variant="body1" color="error" sx={{ mb: 1.5 }}>
            {error || "User details not found."}
          </Typography>
          <Button variant="outlined" size="small" onClick={loadDetails}>
            Try again
          </Button>
        </Paper>
      ) : (
        <>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2.5}
              sx={{
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "space-between",
              }}
            >
              <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "center", minWidth: 0 }}
              >
                <Avatar
                  src={user.profileImage ?? undefined}
                  alt={getDisplayName(user)}
                  sx={{
                    width: 64,
                    height: 64,
                    bgcolor: "primary.main",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                  }}
                >
                  {getInitials(user)}
                </Avatar>
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700 }} noWrap>
                    {getDisplayName(user)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {user.username ? `@${user.username}` : user.email || "—"}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: "block", mt: 0.25 }}
                  >
                    ID: {user.identityId || userId}
                  </Typography>
                </Box>
              </Stack>

              <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
                <Chip
                  label={formatEnumLabel(user.role)}
                  size="small"
                  variant="outlined"
                  sx={{
                    borderColor: "divider",
                    fontWeight: 600,
                    bgcolor: "#f8fafc",
                  }}
                />
                <Chip
                  size="small"
                  icon={
                    <Box
                      sx={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        bgcolor: STATUS_DOT_COLORS[user.status] ?? "#6b7280",
                        ml: 1,
                      }}
                    />
                  }
                  label={formatEnumLabel(user.status)}
                  variant="outlined"
                  sx={{ borderColor: "divider", fontWeight: 600 }}
                />
              </Stack>
            </Stack>

            <Divider sx={{ my: 3 }} />

            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
              Account &amp; Contact Information
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                  md: "repeat(3, minmax(0, 1fr))",
                },
                gap: 2.5,
              }}
            >
              <DetailField
                icon={<EmailOutlinedIcon fontSize="small" />}
                label="Email Address"
                value={user.email || "—"}
              />
              <DetailField
                icon={<PhoneOutlinedIcon fontSize="small" />}
                label="Phone Number"
                value={
                  user.phone
                    ? `${user.countryCode ?? ""} ${user.phone}`.trim()
                    : "—"
                }
              />
              <DetailField
                icon={<PhoneOutlinedIcon fontSize="small" />}
                label="Emergency Contact"
                value={user.emergencyContact || "—"}
              />
              <DetailField
                icon={<PersonOutlinedIcon fontSize="small" />}
                label="Username"
                value={user.username || "—"}
              />
              <DetailField
                icon={<AccessTimeOutlinedIcon fontSize="small" />}
                label="Last Login"
                value={formatDateTime(user.lastLoginAt)}
              />
              <DetailField
                icon={<CalendarTodayOutlinedIcon fontSize="small" />}
                label="Created At"
                value={formatDateTime(user.createdAt)}
              />
            </Box>
          </Paper>

          {user.userProfile && (
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                Official Profile Details
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                    md: "repeat(3, minmax(0, 1fr))",
                  },
                  gap: 2.5,
                }}
              >
                <DetailField
                  icon={<BadgeOutlinedIcon fontSize="small" />}
                  label="Batch ID"
                  value={user.userProfile.badgeNumber || "—"}
                />
                <DetailField
                  icon={<VerifiedUserOutlinedIcon fontSize="small" />}
                  label="Rank"
                  value={user.userProfile.rank || "—"}
                />
                <DetailField
                  icon={<BusinessOutlinedIcon fontSize="small" />}
                  label="Department"
                  value={user.userProfile.department || "—"}
                />
                <DetailField
                  icon={<LocationOnOutlinedIcon fontSize="small" />}
                  label="Station"
                  value={user.userProfile.station || "—"}
                />
                <DetailField
                  icon={<LocationOnOutlinedIcon fontSize="small" />}
                  label="District"
                  value={user.userProfile.district || "—"}
                />
                <DetailField
                  icon={<CalendarTodayOutlinedIcon fontSize="small" />}
                  label="Profile Updated"
                  value={formatDateTime(user.userProfile.updatedAt)}
                />
              </Box>
            </Paper>
          )}
        </>
      )}
    </Stack>
  );
}
