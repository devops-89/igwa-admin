"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import PersonAddOutlinedIcon from "@mui/icons-material/PersonAddOutlined";
import { useUserList } from "@/hooks/users/getUsers";
import { useRegisterUser } from "@/hooks/users/register";
import { USER_ROLE, USER_STATUS } from "@/lib/enum";
import type { UserRequest } from "@/lib/types";
import { useModal } from "@/store/useModal";
import AddUserDialog from "./AddUserDialog";
import { useDashboardSearch } from "@/components/dashboard/DashboardShell";
import UserListTable from "./UserListTable";

export default function UsersPageView() {
  const { searchQuery } = useDashboardSearch();
  const [localSearch, setLocalSearch] = React.useState("");
  const showModal = useModal((state) => state.showModal);
  const { registerUser } = useRegisterUser();
  const { users, meta, loading, error, fetchUsers } = useUserList();

  const [page, setPage] = React.useState(1);
  const [limit, setLimit] = React.useState(10);
  const [role, setRole] = React.useState<USER_ROLE | "">("");
  const combinedSearch = localSearch || searchQuery;
  const [debouncedSearch, setDebouncedSearch] = React.useState(combinedSearch);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(combinedSearch.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [combinedSearch]);

  const loadUsers = React.useCallback(() => {
    void fetchUsers({
      page,
      limit,
      search: debouncedSearch,
      role: role as USER_ROLE,
    });
  }, [fetchUsers, page, limit, debouncedSearch, role]);

  React.useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleAddUser = async (values: UserRequest): Promise<boolean> => {
    const response = await registerUser(values);
    if (!response) {
      return false;
    }

    if (page !== 1) {
      setPage(1);
    } else {
      loadUsers();
    }
    return true;
  };

  const activeOnPage = users.filter(
    (user) => user.status === USER_STATUS.ACTIVE,
  ).length;
  const totalUsers = meta?.total ?? users.length;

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
           
          </Box>

          <Stack
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center", flexWrap: "wrap" }}
          >
            <Chip
              label={`Total: ${totalUsers.toLocaleString()}`}
              size="small"
              sx={{ bgcolor: "#eff6ff", color: "primary.main", fontWeight: 600 }}
            />
            <Chip
              label={`Active on page: ${activeOnPage}`}
              size="small"
              sx={{ bgcolor: "#ecfdf5", color: "#059669", fontWeight: 600 }}
            />
            <Button
              variant="contained"
              size="small"
              startIcon={<PersonAddOutlinedIcon fontSize="small" />}
              onClick={() =>
                showModal(<AddUserDialog onAddUser={handleAddUser} />)
              }
              sx={{ borderRadius: 2, px: 1.75, py: 0.75 }}
            >
              Add User
            </Button>
          </Stack>
        </Stack>
      </Paper>

      <UserListTable
        users={users}
        meta={meta}
        loading={loading}
        error={error}
        page={page}
        limit={limit}
        search={localSearch}
        onSearchChange={setLocalSearch}
        role={role}
        onRoleChange={(newRole) => {
          setRole(newRole);
          setPage(1);
        }}
        onPageChange={setPage}
        onLimitChange={(newLimit) => {
          setLimit(newLimit);
          setPage(1);
        }}
        onRetry={loadUsers}
      />
    </Stack>
  );
}
