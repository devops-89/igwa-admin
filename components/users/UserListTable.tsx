"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import InputAdornment from "@mui/material/InputAdornment";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import TablePagination from "@mui/material/TablePagination";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import GroupAddOutlinedIcon from "@mui/icons-material/GroupAddOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import { USER_ROLE, USER_STATUS } from "@/lib/enum";
import type { PaginationMeta, UserListItem } from "@/lib/types";

interface UserListTableProps {
  users: UserListItem[];
  meta: PaginationMeta | null;
  loading: boolean;
  error: string | null;
  page: number;
  limit: number;
  search: string;
  onSearchChange: (value: string) => void;
  role: USER_ROLE | "";
  onRoleChange: (value: USER_ROLE | "") => void;
  onPageChange: (newPage: number) => void;
  onLimitChange: (newLimit: number) => void;
  onRetry: () => void;
}

type StatusFilter = "All" | USER_STATUS;

const AVATAR_COLORS = [
  "#2563eb",
  "#0d9488",
  "#7c3aed",
  "#ea580c",
  "#db2777",
  "#0284c7",
];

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

function getDisplayName(user: UserListItem): string {
  const fullName =
    user.name?.trim() ||
    `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();
  if (fullName) return fullName;
  if (user.username) return user.username;
  if (user.email) return user.email;
  if (user.phone) return `${user.countryCode ?? ""} ${user.phone}`.trim();
  return "Unnamed User";
}

function getInitials(user: UserListItem): string {
  const first = user.firstName?.trim().charAt(0) ?? "";
  const last = user.lastName?.trim().charAt(0) ?? "";
  if (first || last) {
    return `${first}${last}`.toUpperCase();
  }
  const displayName = getDisplayName(user);
  return displayName.slice(0, 2).toUpperCase();
}

function formatDate(dateString: string | null): string {
  if (!dateString) return "—";
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return "—";
  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function UserListTable({
  users,
  meta,
  loading,
  error,
  page,
  limit,
  search,
  onSearchChange,
  role,
  onRoleChange,
  onPageChange,
  onLimitChange,
  onRetry,
}: UserListTableProps) {
  const router = useRouter();
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("All");

  const cycleFilter = () => {
    const order: StatusFilter[] = [
      "All",
      USER_STATUS.ACTIVE,
      USER_STATUS.PENDING,
      USER_STATUS.INACTIVE,
      USER_STATUS.BLOCKED,
    ];
    const nextIndex = (order.indexOf(statusFilter) + 1) % order.length;
    setStatusFilter(order[nextIndex]);
  };

  const visibleUsers = React.useMemo(() => {
    if (statusFilter === "All") return users;
    return users.filter((user) => user.status === statusFilter);
  }, [users, statusFilter]);

  const totalCount = meta?.total ?? users.length;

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
          flexWrap: "wrap",
          gap: 1.5,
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
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            All Users
          </Typography>
          <Chip
            label={`Showing ${visibleUsers.length} of ${totalCount}`}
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

        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", flexWrap: "wrap", gap: 1 }}
        >
          <TextField
            size="small"
            placeholder="Search users..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchOutlinedIcon
                      sx={{ fontSize: 16, color: "text.secondary" }}
                    />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              width: { xs: "100%", sm: 220 },
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                fontSize: "0.8rem",
                height: 32,
              },
            }}
          />
          <Select
            size="small"
            displayEmpty
            value={role}
            onChange={(e) => onRoleChange(e.target.value as USER_ROLE | "")}
            sx={{
              minWidth: 140,
              height: 32,
              borderRadius: 2,
              fontSize: "0.78rem",
              fontWeight: 500,
              bgcolor: "background.paper",
            }}
          >
            <MenuItem value="">All Roles</MenuItem>
            {Object.values(USER_ROLE).map((roleOption) => (
              <MenuItem key={roleOption} value={roleOption}>
                {formatEnumLabel(roleOption)}
              </MenuItem>
            ))}
          </Select>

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
            Status:{" "}
            {statusFilter === "All" ? "All" : formatEnumLabel(statusFilter)}
          </Button>

          <Button
            variant="outlined"
            size="small"
            startIcon={<RefreshOutlinedIcon sx={{ fontSize: 16 }} />}
            onClick={onRetry}
            disabled={loading}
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
            Refresh
          </Button>
        </Stack>
      </Stack>

      <Box sx={{ overflowX: "auto" }}>
        <Box sx={{ minWidth: 760 }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "2.2fr 1.2fr 1fr 1fr 1fr",
              px: 2.5,
              py: 1.25,
              bgcolor: "#fcfcfd",
              borderBottom: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 600 }}
            >
              User
            </Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 600 }}
            >
              Phone
            </Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 600 }}
            >
              Role
            </Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 600 }}
            >
              Status
            </Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 600, textAlign: "right" }}
            >
              Created
            </Typography>
          </Box>

          {loading ? (
            <Stack
              spacing={1.5}
              sx={{ py: 6, alignItems: "center", justifyContent: "center" }}
            >
              <CircularProgress size={28} />
              <Typography variant="body2" color="text.secondary">
                Loading users...
              </Typography>
            </Stack>
          ) : error && visibleUsers.length === 0 ? (
            <Stack
              spacing={1.5}
              sx={{ py: 5, alignItems: "center", justifyContent: "center" }}
            >
              <Typography variant="body2" color="error">
                {error}
              </Typography>
              <Button variant="outlined" size="small" onClick={onRetry}>
                Try again
              </Button>
            </Stack>
          ) : visibleUsers.length === 0 ? (
            <Box sx={{ py: 5, textAlign: "center" }}>
              <Typography variant="body2" color="text.secondary">
                No users found.
              </Typography>
            </Box>
          ) : (
            visibleUsers.map((user, index) => {
              const displayName = getDisplayName(user);
              const phoneDisplay = user.phone
                ? `${user.countryCode ?? ""} ${user.phone}`.trim()
                : "—";
              const userId = user.identityId;
              const rowKey =
                userId ??
                `${user.email ?? user.phone ?? displayName}-${index}`;

              const handleNavigate = () => {
                if (userId) {
                  router.push(`/dashboard/users/${userId}`);
                }
              };

              return (
                <Box
                  key={rowKey}
                  role={userId ? "button" : undefined}
                  tabIndex={userId ? 0 : undefined}
                  onClick={userId ? handleNavigate : undefined}
                  onKeyDown={
                    userId
                      ? (event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            handleNavigate();
                          }
                        }
                      : undefined
                  }
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "2.2fr 1.2fr 1fr 1fr 1fr",
                    alignItems: "center",
                    px: 2.5,
                    py: 1.5,
                    borderBottom:
                      index < visibleUsers.length - 1 ? "1px solid" : "none",
                    borderColor: "#f1f5f9",
                    cursor: userId ? "pointer" : "default",
                    "&:hover": { bgcolor: userId ? "#f8fafc" : "#fcfcfd" },
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: "center", minWidth: 0 }}
                  >
                    <Avatar
                      src={user.profileImage ?? undefined}
                      alt={displayName}
                      sx={{
                        width: 34,
                        height: 34,
                        bgcolor: AVATAR_COLORS[index % AVATAR_COLORS.length],
                        fontSize: "0.75rem",
                        fontWeight: 600,
                      }}
                    >
                      {getInitials(user)}
                    </Avatar>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                        {displayName}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        noWrap
                        sx={{ display: "block" }}
                      >
                        {user.email || (user.username ? `@${user.username}` : "—")}
                      </Typography>
                    </Box>
                  </Stack>

                  <Typography variant="body2" color="text.secondary" noWrap>
                    {phoneDisplay}
                  </Typography>

                  <Box>
                    <Chip
                      label={formatEnumLabel(user.role)}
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

                  <Stack
                    direction="row"
                    spacing={0.75}
                    sx={{ alignItems: "center" }}
                  >
                    <Box
                      sx={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        bgcolor: STATUS_DOT_COLORS[user.status] ?? "#6b7280",
                      }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      {formatEnumLabel(user.status)}
                    </Typography>
                  </Stack>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ textAlign: "right" }}
                  >
                    {formatDate(user.createdAt)}
                  </Typography>
                </Box>
              );
            })
          )}
        </Box>
      </Box>

      <TablePagination
        component="div"
        count={totalCount}
        page={Math.max(0, page - 1)}
        onPageChange={(_event, newZeroBasedPage) =>
          onPageChange(newZeroBasedPage + 1)
        }
        rowsPerPage={limit}
        onRowsPerPageChange={(event) => {
          onLimitChange(parseInt(event.target.value, 10));
        }}
        rowsPerPageOptions={[10, 25, 50]}
        sx={{
          borderTop: "1px solid",
          borderColor: "divider",
        }}
      />
    </Paper>
  );
}
