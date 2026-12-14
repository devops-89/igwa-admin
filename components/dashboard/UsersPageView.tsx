"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import PersonAddOutlinedIcon from "@mui/icons-material/PersonAddOutlined";
import { useRegisterUser } from "@/hooks/users/register";
import { NEWLY_REGISTERED_USERS } from "@/lib/dashboardData";
import type { RegisteredUser, UserRequest } from "@/lib/types";
import AddUserDialog from "./AddUserDialog";
import { useDashboardSearch } from "./DashboardShell";
import NewlyRegisteredUsers from "./NewlyRegisteredUsers";

const AVATAR_COLORS = [
  "#2563eb",
  "#0d9488",
  "#7c3aed",
  "#ea580c",
  "#db2777",
  "#0284c7",
];

function getInitials(firstName: string, lastName: string): string {
  const first = firstName.trim().charAt(0);
  const last = lastName.trim().charAt(0);
  return `${first}${last}`.toUpperCase() || "U";
}

export default function UsersPageView() {
  const { searchQuery } = useDashboardSearch();
  const { loading, registerUser } = useRegisterUser();

  const [users, setUsers] = React.useState<RegisteredUser[]>(
    NEWLY_REGISTERED_USERS,
  );
  const [dialogOpen, setDialogOpen] = React.useState(false);

  const handleAddUser = async (values: UserRequest): Promise<boolean> => {
    const response = await registerUser(values);
    if (!response) {
      return false;
    }

    const fullName = `${values.firstName} ${values.lastName}`.trim();
    const avatarUrl =
      values.profileImage instanceof File
        ? URL.createObjectURL(values.profileImage)
        : (values.profileImage ?? undefined);

    const newUser: RegisteredUser = {
      id: `usr-${Date.now()}`,
      name: fullName,
      initials: getInitials(values.firstName, values.lastName),
      email: values.email,
      phone: `${values.countryCode} ${values.phone}`.trim(),
      profileImage: avatarUrl,
      avatarColor: AVATAR_COLORS[users.length % AVATAR_COLORS.length],
      plan: "Starter",
      role: values.role,
      status: "Pending",
      tokensUsed: 0,
      registeredAt: "Just now",
    };

    setUsers((prev) => [newUser, ...prev]);
    return true;
  };

  const addedCount = users.length - NEWLY_REGISTERED_USERS.length;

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
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Users Directory
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Manage registered IGWA Admin accounts, plans, and token usage.
            </Typography>
          </Box>

          <Stack
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center", flexWrap: "wrap" }}
          >
            <Chip
              label={`Total: ${(12480 + addedCount).toLocaleString()}`}
              size="small"
              sx={{ bgcolor: "#eff6ff", color: "primary.main", fontWeight: 600 }}
            />
            <Chip
              label={`Active: ${(9840 + addedCount).toLocaleString()}`}
              size="small"
              sx={{ bgcolor: "#ecfdf5", color: "#059669", fontWeight: 600 }}
            />
            <Button
              variant="contained"
              size="small"
              startIcon={<PersonAddOutlinedIcon fontSize="small" />}
              onClick={() => setDialogOpen(true)}
              sx={{ borderRadius: 2, px: 1.75, py: 0.75 }}
            >
              Add User
            </Button>
          </Stack>
        </Stack>
      </Paper>

      <NewlyRegisteredUsers
        searchQuery={searchQuery}
        users={users}
        maxItems={users.length}
      />

      <AddUserDialog
        open={dialogOpen}
        loading={loading}
        onClose={() => setDialogOpen(false)}
        onAddUser={handleAddUser}
      />
    </Stack>
  );
}
