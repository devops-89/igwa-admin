"use client";

import * as React from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import GroupAddOutlinedIcon from "@mui/icons-material/GroupAddOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import { useUserList } from "@/hooks/users/getUsers";
import type { USER_ROLE } from "@/lib/enum";
import type {
  RegisteredUser,
  UserListItem,
  UserVerificationStatus,
} from "@/lib/types";

const AVATAR_COLORS = [
  "#2563eb",
  "#0d9488",
  "#d97706",
  "#ea580c",
  "#db2777",
  "#4f46e5",
  "#059669",
  "#7c3aed",
];

function mapUserToRegisteredUser(
  user: UserListItem,
  index: number,
): RegisteredUser {
  const fullName = [user.firstName, user.lastName].filter(Boolean).join(" ").trim();
  const name = fullName || user.username || user.email || "Unknown User";
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
  const status: UserVerificationStatus =
    user.status === "ACTIVE" ? "Verified" : "Pending";
  const registeredAt = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

  return {
    id: user.identityId || String(index),
    name,
    email: user.email || "",
    phone: user.phone ?? undefined,
    role: user.role,
    plan: "Starter",
    status,
    tokensUsed: 0,
    registeredAt,
    initials: initials || "U",
    avatarColor: AVATAR_COLORS[index % AVATAR_COLORS.length],
    profileImage: user.profileImage ?? undefined,
  };
}

interface NewlyRegisteredUsersProps {
  searchQuery: string;
  users?: RegisteredUser[];
  maxItems?: number;
}

type StatusFilter = "All" | UserVerificationStatus;

export default function NewlyRegisteredUsers({
  searchQuery,
  users: usersProp,
  maxItems = 10,
}: NewlyRegisteredUsersProps) {
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("All");
  const { users: apiUsers, loading, fetchUsers } = useUserList();

  React.useEffect(() => {
    if (!usersProp) {
      void fetchUsers({ page: 1, limit: maxItems, search: "", role: "" as USER_ROLE });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [maxItems, Boolean(usersProp)]);

  const users = React.useMemo(() => {
    if (usersProp) return usersProp;
    return apiUsers.map(mapUserToRegisteredUser);
  }, [usersProp, apiUsers]);

  const cycleFilter = () => {
    setStatusFilter((prev) => {
      if (prev === "All") return "Verified";
      if (prev === "Verified") return "Pending";
      return "All";
    });
  };

  const query = searchQuery.trim().toLowerCase();

  const limitedUsers = React.useMemo(
    () => users.slice(0, maxItems),
    [users, maxItems],
  );

  const visibleUsers = React.useMemo(() => {
    return limitedUsers.filter((user) => {
      const matchesStatus =
        statusFilter === "All" || user.status === statusFilter;
      if (!matchesStatus) return false;
      if (!query) return true;
      return (
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.plan.toLowerCase().includes(query)
      );
    });
  }, [limitedUsers, query, statusFilter]);

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        overflow: "hidden",
        bgcolor: "background.paper",
      }}
    >
      <Stack
        direction="row"
        sx={{
          px: 2.5,
          py: 2,
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid",
          borderColor: "divider",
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
            <GroupAddOutlinedIcon sx={{ fontSize: 17 }} />
          </Box>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              Newly Registered Users
            </Typography>
          </Box>
          <Chip
            label={`Showing ${visibleUsers.length} of ${limitedUsers.length}`}
            size="small"
            sx={{
              bgcolor: "#f1f5f9",
              color: "text.secondary",
              fontWeight: 500,
              fontSize: "0.72rem",
              height: 22,
            }}
          />
        </Stack>

        <Button
          variant="outlined"
          size="small"
          startIcon={<TuneOutlinedIcon sx={{ fontSize: 16 }} />}
          onClick={cycleFilter}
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
          Status: {statusFilter}
        </Button>
      </Stack>

      <Box sx={{ overflowX: "auto" }}>
        <Box sx={{ minWidth: 680 }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "2.2fr 1fr 1fr 1fr 1fr",
              px: 2.5,
              py: 1.25,
              bgcolor: "#fcfcfd",
              borderBottom: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              User
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              Plan
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              Status
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              Tokens Used
            </Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 600, textAlign: "right" }}
            >
              Registered
            </Typography>
          </Box>

          {loading && !usersProp ? (
            <Stack
              direction="row"
              spacing={1.25}
              sx={{ py: 4, justifyContent: "center", alignItems: "center" }}
            >
              <CircularProgress size={20} />
              <Typography variant="body2" color="text.secondary">
                Loading newly registered users...
              </Typography>
            </Stack>
          ) : visibleUsers.length === 0 ? (
            <Box sx={{ py: 4, textAlign: "center" }}>
              <Typography variant="body2" color="text.secondary">
                No matching newly registered users.
              </Typography>
            </Box>
          ) : (
            visibleUsers.map((user, index) => (
              <Box
                key={user.id}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "2.2fr 1fr 1fr 1fr 1fr",
                  alignItems: "center",
                  px: 2.5,
                  py: 1.5,
                  borderBottom:
                    index < visibleUsers.length - 1 ? "1px solid" : "none",
                  borderColor: "#f1f5f9",
                  "&:hover": { bgcolor: "#fcfcfd" },
                }}
              >
                <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", minWidth: 0 }}>
                  <Avatar
                    src={user.profileImage}
                    alt={user.name}
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: user.avatarColor,
                      fontSize: "0.75rem",
                      fontWeight: 600,
                    }}
                  >
                    {user.initials}
                  </Avatar>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                      {user.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      noWrap
                      sx={{ display: "block" }}
                    >
                      {user.phone ? `${user.email} · ${user.phone}` : user.email}
                    </Typography>
                  </Box>
                </Stack>

                <Box>
                  <Chip
                    label={
                      user.role
                        ? user.role
                            .toLowerCase()
                            .split("_")
                            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                            .join(" ")
                        : user.plan
                    }
                    size="small"
                    variant="outlined"
                    sx={{
                      borderColor: "divider",
                      fontSize: "0.72rem",
                      fontWeight: 500,
                      height: 22,
                    }}
                  />
                </Box>

                <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                  <Box
                    sx={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      bgcolor:
                        user.status === "Verified" ? "#10b981" : "#f59e0b",
                    }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    {user.status}
                  </Typography>
                </Stack>

                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {user.tokensUsed.toLocaleString()}
                </Typography>

                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ textAlign: "right" }}
                >
                  {user.registeredAt}
                </Typography>
              </Box>
            ))
          )}
        </Box>
      </Box>
    </Paper>
  );
}
