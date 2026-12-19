import { useCallback, useState } from "react";
import axios from "axios";
import { userControllers } from "@/app/api/userControllers";
import type { UserDetails } from "@/lib/types";
import { useSnackbarStore } from "@/store/snackbarStore";

export const useUserDetails = () => {
  const [user, setUser] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const showSnackbar = useSnackbarStore((state) => state.showSnackbar);

  const fetchUserDetails = useCallback(
    async (id: string) => {
      if (!id) {
        setLoading(false);
        setError("User ID is missing");
        return null;
      }

      setLoading(true);
      setError(null);
      try {
        const response = await userControllers.getUserProfile(id);
        const payload = response.data;

        if (!payload?.success || !payload.data) {
          const message = payload?.message || "Failed to fetch user profile";
          setError(message);
          showSnackbar(message, "error");
          return null;
        }

        setUser(payload.data);
        return payload.data;
      } catch (err) {
        const errorMessage = axios.isAxiosError<{ message?: string }>(err)
          ? err.response?.data?.message || err.message
          : err instanceof Error
            ? err.message
            : "Failed to fetch user profile";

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
    user,
    loading,
    error,
    fetchUserDetails,
  };
};
