import { useCallback, useState } from "react";
import axios from "axios";
import { feedbackControllers } from "@/app/api/feedbackControllers";
import type { FeedbackCommentItem, PaginationMeta } from "@/lib/types";
import { useSnackbarStore } from "@/store/snackbarStore";

export const useFeedbackComments = () => {
  const [comments, setComments] = useState<FeedbackCommentItem[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const showSnackbar = useSnackbarStore((state) => state.showSnackbar);

  const fetchComments = useCallback(
    async (id: string) => {
      if (!id) {
        setLoading(false);
        setError("Feedback ID is missing");
        return null;
      }

      setLoading(true);
      setError(null);
      try {
        const response = await feedbackControllers.getFeedbackComments(id);
        const payload = response.data;

        if (!payload?.success) {
          const message = payload?.message || "Failed to fetch comments";
          setError(message);
          showSnackbar(message, "error");
          return null;
        }

        setComments(payload.data ?? []);
        setMeta(payload.meta ?? null);
        return payload;
      } catch (err) {
        const errorMessage = axios.isAxiosError<{ message?: string }>(err)
          ? err.response?.data?.message || err.message
          : err instanceof Error
            ? err.message
            : "Failed to fetch comments";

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
    comments,
    meta,
    loading,
    error,
    fetchComments,
  };
};
