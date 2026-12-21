import { useCallback, useState } from "react";
import axios from "axios";
import { userControllers } from "@/app/api/userControllers";
import type { UserChatHistoryItem } from "@/lib/types";
import { useSnackbarStore } from "@/store/snackbarStore";

export const useUserChatHistory = () => {
  const [chats, setChats] = useState<UserChatHistoryItem[]>([]);
  const [nextCursor, setNextCursor] = useState<string>("");
  const [hasMore, setHasMore] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const showSnackbar = useSnackbarStore((state) => state.showSnackbar);

  const fetchChatHistory = useCallback(
    async (
      userId: string,
      cursor: string | number = 1,
      limit = 10,
      append = false,
    ) => {
      if (!userId) return;

      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      setError(null);

      try {
        const response = await userControllers.getUserChatHistory(
          userId,
          cursor,
          limit,
        );
        const payload = response.data;

        if (payload?.success === false) {
          const message = "Failed to fetch chat history";
          setError(message);
          showSnackbar(message, "error");
          return;
        }

        const items = payload?.data ?? [];
        setChats((prev) => (append ? [...prev, ...items] : items));
        setNextCursor(payload?.next_cursor ?? "");
        setHasMore(Boolean(payload?.has_more));
      } catch (err) {
        const errorMessage = axios.isAxiosError<{ message?: string }>(err)
          ? err.response?.data?.message || err.message
          : err instanceof Error
            ? err.message
            : "Failed to fetch chat history";

        setError(errorMessage);
        showSnackbar(errorMessage, "error");
      } finally {
        if (append) {
          setLoadingMore(false);
        } else {
          setLoading(false);
        }
      }
    },
    [showSnackbar],
  );

  return {
    chats,
    nextCursor,
    hasMore,
    loading,
    loadingMore,
    error,
    fetchChatHistory,
  };
};
