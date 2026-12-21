import { useCallback, useState } from "react";
import axios from "axios";
import { userControllers } from "@/app/api/userControllers";
import type { ChatHistoryDetailsData } from "@/lib/types";
import { useSnackbarStore } from "@/store/snackbarStore";

export const useChatDetails = () => {
  const [chatDetails, setChatDetails] = useState<ChatHistoryDetailsData | null>(
    null,
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const showSnackbar = useSnackbarStore((state) => state.showSnackbar);

  const fetchChatDetails = useCallback(
    async (userId: string, conversationId: string) => {
      if (!userId || !conversationId) return;

      setLoading(true);
      setError(null);
      try {
        const response = await userControllers.getChatDetails(
          userId,
          conversationId,
        );
        const payload = response.data;

        if (payload?.success === false) {
          const message = "Failed to fetch chat details";
          setError(message);
          showSnackbar(message, "error");
          return;
        }

        setChatDetails(payload?.data ?? null);
      } catch (err) {
        const errorMessage = axios.isAxiosError<{ message?: string }>(err)
          ? err.response?.data?.message || err.message
          : err instanceof Error
            ? err.message
            : "Failed to fetch chat details";

        setError(errorMessage);
        showSnackbar(errorMessage, "error");
      } finally {
        setLoading(false);
      }
    },
    [showSnackbar],
  );

  return {
    chatDetails,
    loading,
    error,
    fetchChatDetails,
  };
};
