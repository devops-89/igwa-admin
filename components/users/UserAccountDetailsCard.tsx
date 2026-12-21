"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import type { UserDetails } from "@/lib/types";
import { formatDateTime, formatEnumLabel } from "./userDetailsUtils";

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
    <Box
      sx={{
        p: 2,
        borderRadius: 2.5,
        bgcolor: "#f8fafc",
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: "center", mb: 0.75 }}
      >
        <Box sx={{ color: "text.secondary", display: "flex" }}>{icon}</Box>
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
          {label}
        </Typography>
      </Stack>
      <Typography variant="body2" sx={{ fontWeight: 600, wordBreak: "break-word" }}>
        {value}
      </Typography>
    </Box>
  );
}

interface UserAccountDetailsCardProps {
  user: UserDetails;
}

export default function UserAccountDetailsCard({
  user,
}: UserAccountDetailsCardProps) {
  return (
    <>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
        }}
      >
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
          Account Details
        </Typography>
        <Divider sx={{ mb: 2.5 }} />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: 2,
          }}
        >
          <DetailField
            icon={<EmailOutlinedIcon fontSize="small" />}
            label="Email"
            value={user.email || "—"}
          />
          <DetailField
            icon={<PhoneOutlinedIcon fontSize="small" />}
            label="Phone"
            value={user.phone || "—"}
          />
          <DetailField
            icon={<BadgeOutlinedIcon fontSize="small" />}
            label="Role"
            value={formatEnumLabel(user.role)}
          />
          <DetailField
            icon={<VerifiedUserOutlinedIcon fontSize="small" />}
            label="Status"
            value={formatEnumLabel(user.status)}
          />
          <DetailField
            icon={<CalendarTodayOutlinedIcon fontSize="small" />}
            label="Registered"
            value={formatDateTime(user.createdAt)}
          />
          <DetailField
            icon={<AccessTimeOutlinedIcon fontSize="small" />}
            label="Last Updated"
            value={formatDateTime(user.updatedAt)}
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
            bgcolor: "background.paper",
          }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
            Profile Details
          </Typography>
          <Divider sx={{ mb: 2.5 }} />

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
              },
              gap: 2,
            }}
          >
            <DetailField
              icon={<BusinessOutlinedIcon fontSize="small" />}
              label="Department"
              value={user.userProfile.department || "—"}
            />
            <DetailField
              icon={<BadgeOutlinedIcon fontSize="small" />}
              label="Rank"
              value={user.userProfile.rank || "—"}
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
  );
}
