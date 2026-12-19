import { useCallback, useState } from "react";
import axios from "axios";
import { userControllers } from "@/app/api/userControllers";
import type {
  PAGINATION_REQUEST,
  PaginationMeta,
  UserListItem,
} from "@/lib/types";
import { useSnackbarStore } from "@/store/snackbarStore";

export const useUserList = () => {
  const [users, setUsers] = useState<UserListItem[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const showSnackbar = useSnackbarStore((state) => state.showSnackbar);

  const fetchUsers = useCallback(
    async (params: PAGINATION_REQUEST) => {
      setLoading(true);
      setError(null);
      try {
        const response = await userControllers.userList(params);
        const payload = response.data;

        if (!payload?.success) {
          const message = payload?.message || "Failed to fetch users";
          setError(message);
          showSnackbar(message, "error");
          return null;
        }

        setUsers(payload.data ?? []);
        setMeta(payload.meta ?? null);
        return payload;
      } catch (err) {
        const errorMessage = axios.isAxiosError<{ message?: string }>(err)
          ? err.response?.data?.message || err.message
          : err instanceof Error
            ? err.message
            : "Failed to fetch users";

        setError(errorMessage);
        showSnackbar(errorMessage, "error");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [showSnackbar],
  );

  return {
    users,
    meta,
    loading,
    error,
    fetchUsers,
  };
};
