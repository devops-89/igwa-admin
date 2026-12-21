"use client";

import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { UserDetails } from "@/lib/types";
import {
  STATUS_DOT_COLORS,
  formatEnumLabel,
  getDisplayName,
  getInitials,
} from "./userDetailsUtils";

interface UserProfileHeaderProps {
  user: UserDetails;
  userId: string;
}

export default function UserProfileHeader({
  user,
  userId,
}: UserProfileHeaderProps) {
  return (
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
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2.5}
        sx={{
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
        }}
      >
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Avatar
            src={user.profileImage || undefined}
            alt={getDisplayName(user)}
            sx={{
              width: 60,
              height: 60,
              bgcolor: "primary.main",
              fontSize: "1.15rem",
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
            sx={{
              fontWeight: 600,
              bgcolor: "#f8fafc",
              border: "1px solid",
              borderColor: "divider",
            }}
          />
        </Stack>
      </Stack>
    </Paper>
  );
}
