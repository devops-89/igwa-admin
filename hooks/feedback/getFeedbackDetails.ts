import { useCallback, useState } from "react";
import axios from "axios";
import { feedbackControllers } from "@/app/api/feedbackControllers";
import type { FeedbackStatus } from "@/lib/enum";
import type { FeedbackItem } from "@/lib/types";
import { useSnackbarStore } from "@/store/snackbarStore";

export const useFeedbackDetails = () => {
  const [feedback, setFeedback] = useState<FeedbackItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const showSnackbar = useSnackbarStore((state) => state.showSnackbar);

  const updateLocalStatus = useCallback((status: FeedbackStatus) => {
    setFeedback((prev) => (prev ? { ...prev, status } : prev));
  }, []);

  const fetchFeedbackDetails = useCallback(
    async (id: string) => {
      if (!id) {
        setLoading(false);
        setError("Feedback ID is missing");
        return null;
      }

      setLoading(true);
      setError(null);
      try {
        const response = await feedbackControllers.getFeedbackDetails(id);
        const payload = response.data;

        if (!payload?.success || !payload.data) {
          const message = payload?.message || "Failed to fetch feedback details";
          setError(message);
          showSnackbar(message, "error");
          return null;
        }

        setFeedback(payload.data);
        return payload.data;
      } catch (err) {
        const errorMessage = axios.isAxiosError<{ message?: string }>(err)
          ? err.response?.data?.message || err.message
          : err instanceof Error
            ? err.message
            : "Failed to fetch feedback details";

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
    feedback,
    loading,
    error,
    fetchFeedbackDetails,
    updateLocalStatus,
  };
};
