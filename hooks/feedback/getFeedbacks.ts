import { useCallback, useState } from "react";
import axios from "axios";
import { feedbackControllers } from "@/app/api/feedbackControllers";
import type { FeedbackStatus } from "@/lib/enum";
import type { FeedbackItem, PaginationMeta } from "@/lib/types";
import { useSnackbarStore } from "@/store/snackbarStore";

export const useFeedbacks = () => {
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const showSnackbar = useSnackbarStore((state) => state.showSnackbar);

  const updateFeedbackStatusLocal = useCallback(
    (id: string, status: FeedbackStatus) => {
      setFeedbacks((prev) =>
        prev.map((item) =>
          item.identityId === id ? { ...item, status } : item,
        ),
      );
    },
    [],
  );

  const fetchFeedbacks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await feedbackControllers.getFeedbacks();
      const payload = response.data;

      if (!payload?.success) {
        const message = payload?.message || "Failed to fetch feedbacks";
        setError(message);
        showSnackbar(message, "error");
        return null;
      }

      setFeedbacks(payload.data ?? []);
      setMeta(payload.meta ?? null);
      return payload;
    } catch (err) {
      const errorMessage = axios.isAxiosError<{ message?: string }>(err)
        ? err.response?.data?.message || err.message
        : err instanceof Error
          ? err.message
          : "Failed to fetch feedbacks";

      setError(errorMessage);
      showSnackbar(errorMessage, "error");
      return null;
    } finally {
      setLoading(false);
    }
  }, [showSnackbar]);

  return {
    feedbacks,
    meta,
    loading,
    error,
    fetchFeedbacks,
    updateFeedbackStatusLocal,
  };
};
